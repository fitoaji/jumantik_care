<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class PemeriksaanApiController extends Controller
{
    /**
     * GET /api/pemeriksaan
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $role = $user->role ?? '';

        abort_unless(
            in_array($role, [
                'petugas',
                'ketua_jumantik',
                'koordinator'
            ], true),
            403,
            'Anda tidak memiliki akses.'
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

        if ($request->filled('tanggal_pemeriksaan')) {
            $request->validate([
                'tanggal_pemeriksaan' => ['date']
            ]);

            $query->whereDate(
                'pemeriksaan.tanggal_pemeriksaan',
                $request->tanggal_pemeriksaan
            );
        }

        return response()->json([
            'success' => true,
            'message' => 'Data pemeriksaan berhasil diambil.',
            'data' => $query->limit(500)->get()
        ], 200);
    }


    /**
     * POST /api/pemeriksaan
     */
    public function store(Request $request)
    {
        $user = $request->user();

        abort_unless(
            ($user->role ?? null) === 'petugas',
            403,
            'Hanya Petugas Jumantik yang dapat melakukan pemeriksaan.'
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
                    'Terdapat objek yang bukan bagian dari wilayah tugas Anda atau sudah tidak aktif.'
            ]);
        }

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
                    'Beberapa objek sudah diperiksa pada tanggal tersebut.'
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
                        'petugas_id' => $user->getAuthIdentifier(),
                        'tanggal_pemeriksaan' =>
                            $validated['tanggal_pemeriksaan'],
                        'hasil_jentik' => $item['hasil_jentik'],
                        'tiga_m_plus' => $item['tiga_m_plus'],
                        'catatan' => $item['catatan'] ?? null,
                        'created_at' => $now,
                    ];
                })
                ->all();

            $db->table('pemeriksaan')->insert($records);
        });

        return response()->json([
            'success' => true,
            'message' => 'Pemeriksaan berhasil disimpan.',
            'tanggal_pemeriksaan' =>
                $validated['tanggal_pemeriksaan'],
            'jumlah_data' => count($validated['items'])
        ], 201);
    }
}
