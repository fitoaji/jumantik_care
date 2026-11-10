<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PemeriksaanController extends Controller
{
    // ==========================================
    // DAFTAR PEMERIKSAAN
    // ==========================================

    public function index(Request $request): Response
    {
        $user = $request->user();
        $role = $user->role ?? '';

        abort_unless(
            in_array($role, [
                'petugas',
                'ketua_jumantik',
                'koordinator'
            ], true),
            403
        );

        $query = DB::connection('supabase')
            ->table('pemeriksaan')
            ->leftJoin(
                'rumah',
                'rumah.id',
                '=',
                'pemeriksaan.rumah_id'
            )
            ->leftJoin(
                'wilayah',
                'wilayah.id',
                '=',
                'rumah.wilayah_id'
            )
            ->leftJoin('verifikasi_laporan as v', function ($join) {
                $join->on(
                    'v.petugas_id',
                    '=',
                    'pemeriksaan.petugas_id'
                )->on(
                    'v.tanggal_pemeriksaan',
                    '=',
                    'pemeriksaan.tanggal_pemeriksaan'
                );
            })
            ->select(
                'pemeriksaan.*',
                'rumah.kode_rumah',
                'rumah.nama_objek',
                'rumah.jenis_tatanan',
                'rumah.alamat',
                'wilayah.rt',
                'wilayah.rw',
                DB::raw("COALESCE(v.status, 'menunggu') as status_verifikasi"),
                'v.catatan_revisi'
            )
            ->orderByDesc('pemeriksaan.tanggal_pemeriksaan')
            ->orderByDesc('pemeriksaan.id');

        if ($role === 'petugas') {
            $query->where(
                'pemeriksaan.petugas_id',
                $user->getAuthIdentifier()
            );
        } elseif ($role === 'ketua_jumantik') {
            abort_unless(
                $user->rw_id,
                403,
                'RW akun belum ditentukan.'
            );

            $query->where('wilayah.rw_id', $user->rw_id);
        }

        return Inertia::render('Pemeriksaan/Index', [
            'items' => $query->limit(500)->get(),
            'role' => $role,
        ]);
    }


    // ==========================================
    // FORM PEMERIKSAAN BARU
    // ==========================================

    public function create(Request $request): Response
    {
        $user = $request->user();

        abort_unless(
            ($user->role ?? null) === 'petugas',
            403
        );

        $wilayahId = $user->wilayah_id;

        abort_unless(
            $wilayahId,
            403,
            'Wilayah petugas belum ditentukan.'
        );

        $validated = $request->validate([
            'tanggal_pemeriksaan' => ['nullable', 'date'],
        ]);

        $tanggal = $validated['tanggal_pemeriksaan']
            ?? Carbon::today()->toDateString();

        $tanggalCarbon = Carbon::parse($tanggal);

        $isInspectionDay = in_array(
            $tanggalCarbon->dayOfWeekIso,
            [2, 5],
            true
        );

        $db = DB::connection('supabase');

        $totalObjects = $db->table('rumah')
            ->where('wilayah_id', $wilayahId)
            ->where('status_aktif', true)
            ->count();

        $houses = $db->table('rumah')
            ->where('rumah.wilayah_id', $wilayahId)
            ->where('rumah.status_aktif', true)
            ->whereNotExists(function ($query) use ($tanggal) {
                $query->select(DB::raw(1))
                    ->from('pemeriksaan')
                    ->whereColumn(
                        'pemeriksaan.rumah_id',
                        'rumah.id'
                    )
                    ->whereDate(
                        'pemeriksaan.tanggal_pemeriksaan',
                        $tanggal
                    );
            })
            ->orderBy('rumah.jenis_tatanan')
            ->orderBy('rumah.kode_rumah')
            ->get([
                'rumah.id',
                'rumah.kode_rumah',
                'rumah.alamat',
                'rumah.nama_objek',
                'rumah.jenis_tatanan',
            ]);

        return Inertia::render('Pemeriksaan/Create', [
            'houses' => $houses,
            'tanggalPemeriksaan' => $tanggal,
            'isInspectionDay' => $isInspectionDay,
            'totalObjects' => $totalObjects,
        ]);
    }


    // ==========================================
    // SIMPAN PEMERIKSAAN MASSAL
    // PARTIAL SAVE
    // ==========================================

    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();

        abort_unless(
            ($user->role ?? null) === 'petugas',
            403
        );

        $wilayahId = $user->wilayah_id;

        abort_unless(
            $wilayahId,
            403,
            'Wilayah petugas belum ditentukan.'
        );

        $validated = $request->validate([
            'tanggal_pemeriksaan' => [
                'required',
                'date'
            ],

            'items' => [
                'required',
                'array',
                'min:1'
            ],

            'items.*.rumah_id' => [
                'required',
                'integer',
                'distinct'
            ],

            'items.*.hasil_jentik' => [
                'required',
                'in:positif,negatif'
            ],

            'items.*.tiga_m_plus' => [
                'required',
                'boolean'
            ],

            'items.*.catatan' => [
                'nullable',
                'string',
                'max:2000'
            ],
        ]);

        $tanggal = Carbon::parse(
            $validated['tanggal_pemeriksaan']
        );

        if (!in_array($tanggal->dayOfWeekIso, [2, 5], true)) {
            throw ValidationException::withMessages([
                'tanggal_pemeriksaan' =>
                    'Pemeriksaan hanya dapat dilakukan pada hari Selasa dan Jumat.'
            ]);
        }

        $db = DB::connection('supabase');

        $houses = $db->table('rumah')
            ->where('wilayah_id', $wilayahId)
            ->where('status_aktif', true)
            ->pluck('id')
            ->map(fn ($id) => (int) $id);

        $submittedIds = collect($validated['items'])
            ->pluck('rumah_id')
            ->map(fn ($id) => (int) $id)
            ->unique()
            ->values();

        $validIds = $submittedIds->intersect($houses);

        if (
            $houses->isEmpty() ||
            $validIds->count() !== $submittedIds->count()
        ) {
            throw ValidationException::withMessages([
                'items' =>
                    'Terdapat objek yang bukan bagian dari wilayah tugas Anda.'
            ]);
        }

        // Cegah pemeriksaan ganda
        $alreadyChecked = $db->table('pemeriksaan')
            ->whereIn('rumah_id', $submittedIds->all())
            ->whereDate(
                'tanggal_pemeriksaan',
                $validated['tanggal_pemeriksaan']
            )
            ->exists();

        if ($alreadyChecked) {
            throw ValidationException::withMessages([
                'items' =>
                    'Beberapa objek sudah diperiksa pada tanggal tersebut. Silakan refresh halaman.'
            ]);
        }

        $db->transaction(function () use (
            $db,
            $validated,
            $user
        ) {
            $now = now();

            $records = collect($validated['items'])
                ->map(function ($item) use (
                    $validated,
                    $user,
                    $now
                ) {
                    return [
                        'rumah_id' => $item['rumah_id'],
                        'petugas_id' =>
                            $user->getAuthIdentifier(),
                        'tanggal_pemeriksaan' =>
                            $validated['tanggal_pemeriksaan'],
                        'hasil_jentik' =>
                            $item['hasil_jentik'],
                        'tiga_m_plus' =>
                            $item['tiga_m_plus'],
                        'catatan' =>
                            $item['catatan'] ?? null,
                        'created_at' => $now,
                    ];
                })
                ->all();

            $db->table('pemeriksaan')->insert($records);
        });

        return redirect()
            ->to(
                '/pemeriksaan/create?tanggal_pemeriksaan=' .
                urlencode($validated['tanggal_pemeriksaan'])
            )
            ->with(
                'success',
                'Pemeriksaan berhasil disimpan. Silakan lanjutkan objek yang belum diperiksa.'
            );
    }


    // ==========================================
    // FORM EDIT LAPORAN REVISI
    // ==========================================

    public function editRevision(
        Request $request,
        string $tanggal
    ): Response {
        $user = $request->user();

        abort_unless(
            ($user->role ?? null) === 'petugas',
            403
        );

        $tanggal = Carbon::parse($tanggal)->toDateString();

        $db = DB::connection('supabase');

        // Pastikan laporan milik Petugas dan berstatus revisi
        $verification = $db->table('verifikasi_laporan')
            ->where('petugas_id', $user->getAuthIdentifier())
            ->whereDate('tanggal_pemeriksaan', $tanggal)
            ->where('status', 'revisi')
            ->first();

        abort_unless(
            $verification,
            403,
            'Laporan ini tidak sedang menunggu revisi.'
        );

        // Ambil seluruh objek yang pernah diperiksa pada tanggal tersebut
        $items = $db->table('pemeriksaan as p')
            ->join('rumah as r', 'r.id', '=', 'p.rumah_id')
            ->where('p.petugas_id', $user->getAuthIdentifier())
            ->whereDate('p.tanggal_pemeriksaan', $tanggal)
            ->orderBy('r.kode_rumah')
            ->select(
                'p.id',
                'p.rumah_id',
                'p.hasil_jentik',
                'p.tiga_m_plus',
                'p.catatan',
                'r.kode_rumah',
                'r.nama_objek',
                'r.jenis_tatanan',
                'r.alamat'
            )
            ->get();

        abort_if(
            $items->isEmpty(),
            404,
            'Data pemeriksaan tidak ditemukan.'
        );

        return Inertia::render('Pemeriksaan/Revisi', [
            'items' => $items,
            'tanggalPemeriksaan' => $tanggal,
            'catatanRevisi' => $verification->catatan_revisi,
        ]);
    }


    // ==========================================
    // SIMPAN PERBAIKAN LAPORAN
    // ==========================================

    public function updateRevision(Request $request): RedirectResponse
    {
        $user = $request->user();

        abort_unless(
            ($user->role ?? null) === 'petugas',
            403
        );

        $validated = $request->validate([
            'tanggal_pemeriksaan' => [
                'required',
                'date'
            ],

            'items' => [
                'required',
                'array',
                'min:1'
            ],

            'items.*.id' => [
                'required',
                'integer',
                'distinct'
            ],

            'items.*.hasil_jentik' => [
                'required',
                'in:positif,negatif'
            ],

            'items.*.tiga_m_plus' => [
                'required',
                'boolean'
            ],

            'items.*.catatan' => [
                'nullable',
                'string',
                'max:2000'
            ],
        ]);

        $tanggal = Carbon::parse(
            $validated['tanggal_pemeriksaan']
        )->toDateString();

        $db = DB::connection('supabase');

        // Pastikan laporan masih berstatus revisi
        $verification = $db->table('verifikasi_laporan')
            ->where('petugas_id', $user->getAuthIdentifier())
            ->whereDate('tanggal_pemeriksaan', $tanggal)
            ->where('status', 'revisi')
            ->first();

        abort_unless(
            $verification,
            403,
            'Laporan tidak dapat diubah karena tidak berstatus revisi.'
        );

        // Ambil seluruh ID pemeriksaan milik Petugas pada tanggal tersebut
        $existingIds = $db->table('pemeriksaan')
            ->where('petugas_id', $user->getAuthIdentifier())
            ->whereDate('tanggal_pemeriksaan', $tanggal)
            ->pluck('id')
            ->map(fn ($id) => (int) $id)
            ->sort()
            ->values();

        $submittedIds = collect($validated['items'])
            ->pluck('id')
            ->map(fn ($id) => (int) $id)
            ->unique()
            ->sort()
            ->values();

        // Pastikan tidak ada objek yang dilewati atau ditambahkan
        if ($existingIds->all() !== $submittedIds->all()) {
            throw ValidationException::withMessages([
                'items' =>
                    'Data pemeriksaan tidak lengkap atau tidak sesuai. Silakan muat ulang halaman.'
            ]);
        }

        $db->transaction(function () use (
            $db,
            $validated,
            $user,
            $tanggal
        ) {
            foreach ($validated['items'] as $item) {
                $updated = $db->table('pemeriksaan')
                    ->where('id', $item['id'])
                    ->where('petugas_id', $user->getAuthIdentifier())
                    ->whereDate('tanggal_pemeriksaan', $tanggal)
                    ->update([
                        'hasil_jentik' => $item['hasil_jentik'],
                        'tiga_m_plus' => $item['tiga_m_plus'],
                        'catatan' => $item['catatan'] ?? null,
                    ]);

                if (!$updated) {
                    throw ValidationException::withMessages([
                        'items' =>
                            'Salah satu data pemeriksaan gagal diperbarui.'
                    ]);
                }
            }

            // Setelah dikirim ulang, status kembali menunggu
            $db->table('verifikasi_laporan')
                ->where('petugas_id', $user->getAuthIdentifier())
                ->whereDate('tanggal_pemeriksaan', $tanggal)
                ->where('status', 'revisi')
                ->update([
                    'status' => 'menunggu',
                    'catatan_revisi' => null,
                    'tanggal_verifikasi' => null,
                    'updated_at' => now(),
                ]);
        });

        return redirect()
            ->route('pemeriksaan.index')
            ->with(
                'success',
                'Perbaikan laporan berhasil dikirim. Laporan sekarang menunggu verifikasi Ketua Jumantik.'
            );
    }
}
