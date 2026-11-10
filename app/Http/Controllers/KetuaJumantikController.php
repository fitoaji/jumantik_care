<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class KetuaJumantikController extends Controller
{
    /**
     * Memastikan akun merupakan Ketua Jumantik
     * dan memiliki RW.
     */
    private function authorizeKetua(Request $request): void
    {
        $user = $request->user();

        abort_unless(
            ($user->role ?? null) === 'ketua_jumantik',
            403,
            'Anda tidak memiliki akses ke halaman ini.'
        );

        abort_unless(
            $user->rw_id,
            403,
            'Akun Ketua Jumantik belum memiliki RW.'
        );
    }

    /**
     * Menampilkan laporan Petugas berdasarkan RW Ketua.
     */
    public function index(Request $request): Response
    {
        $this->authorizeKetua($request);

        $user = $request->user();
        $db = DB::connection('supabase');

        $reports = $db->table('pemeriksaan as p')
            ->join('rumah as r', 'r.id', '=', 'p.rumah_id')
            ->join('wilayah as w', 'w.id', '=', 'r.wilayah_id')
            ->join('profiles as prof', 'prof.id', '=', 'p.petugas_id')
            ->leftJoin('verifikasi_laporan as v', function ($join) {
                $join->on('v.petugas_id', '=', 'p.petugas_id')
                    ->on(
                        'v.tanggal_pemeriksaan',
                        '=',
                        'p.tanggal_pemeriksaan'
                    );
            })
            ->where('w.rw_id', $user->rw_id)
            ->select(
                'p.petugas_id',
                'prof.nama_lengkap as nama_petugas',
                'w.rw',
                'w.rt',
                'p.tanggal_pemeriksaan',

                DB::raw('COUNT(p.id) as total_objek'),

                DB::raw("
                    SUM(
                        CASE
                            WHEN p.hasil_jentik = 'positif'
                            THEN 1 ELSE 0
                        END
                    ) as jentik_positif
                "),

                DB::raw("
                    SUM(
                        CASE
                            WHEN p.hasil_jentik = 'negatif'
                            THEN 1 ELSE 0
                        END
                    ) as jentik_negatif
                "),

                DB::raw("
                    COALESCE(v.status, 'menunggu')
                    as status_verifikasi
                "),

                'v.catatan_revisi'
            )
            ->groupBy(
                'p.petugas_id',
                'prof.nama_lengkap',
                'w.rw',
                'w.rt',
                'p.tanggal_pemeriksaan',
                'v.status',
                'v.catatan_revisi'
            )
            ->orderByDesc('p.tanggal_pemeriksaan')
            ->orderBy('w.rt')
            ->get();

        $nomorRw = $db->table('wilayah_rw')
            ->where('id', $user->rw_id)
            ->value('nomor_rw');

        return Inertia::render('Ketua/Laporan/Index', [
            'reports' => $reports,
            'rwId' => $user->rw_id,
            'nomorRw' => $nomorRw,
        ]);
    }

    /**
     * Menyetujui laporan Petugas.
     */
    public function approve(Request $request): RedirectResponse
    {
        $this->authorizeKetua($request);

        $validated = $request->validate([
            'petugas_id' => ['required', 'uuid'],
            'tanggal_pemeriksaan' => ['required', 'date'],
        ]);

        $this->ensureReportBelongsToRw(
            $request,
            $validated['petugas_id'],
            $validated['tanggal_pemeriksaan']
        );

        $this->saveVerification(
            $request,
            $validated['petugas_id'],
            $validated['tanggal_pemeriksaan'],
            'disetujui',
            null
        );

        return back()->with(
            'success',
            'Laporan berhasil disetujui.'
        );
    }

    /**
     * Mengembalikan laporan untuk revisi.
     */
    public function revise(Request $request): RedirectResponse
    {
        $this->authorizeKetua($request);

        $validated = $request->validate([
            'petugas_id' => ['required', 'uuid'],
            'tanggal_pemeriksaan' => ['required', 'date'],
            'catatan_revisi' => ['required', 'string', 'max:2000'],
        ]);

        $this->ensureReportBelongsToRw(
            $request,
            $validated['petugas_id'],
            $validated['tanggal_pemeriksaan']
        );

        $this->saveVerification(
            $request,
            $validated['petugas_id'],
            $validated['tanggal_pemeriksaan'],
            'revisi',
            $validated['catatan_revisi']
        );

        return back()->with(
            'success',
            'Laporan berhasil dikembalikan untuk revisi.'
        );
    }

    /**
     * Memastikan laporan benar-benar berada di RW Ketua.
     */
    private function ensureReportBelongsToRw(
        Request $request,
        string $petugasId,
        string $tanggal
    ): void {
        $user = $request->user();

        $exists = DB::connection('supabase')
            ->table('pemeriksaan as p')
            ->join('rumah as r', 'r.id', '=', 'p.rumah_id')
            ->join('wilayah as w', 'w.id', '=', 'r.wilayah_id')
            ->where('p.petugas_id', $petugasId)
            ->whereDate('p.tanggal_pemeriksaan', $tanggal)
            ->where('w.rw_id', $user->rw_id)
            ->exists();

        if (!$exists) {
            throw ValidationException::withMessages([
                'laporan' => 'Laporan tidak ditemukan dalam wilayah RW Anda.',
            ]);
        }
    }

    /**
     * Menyimpan atau memperbarui status verifikasi.
     */
    private function saveVerification(
        Request $request,
        string $petugasId,
        string $tanggal,
        string $status,
        ?string $catatan
    ): void {
        $user = $request->user();
        $now = now();

        DB::connection('supabase')
            ->table('verifikasi_laporan')
            ->upsert(
                [[
                    'petugas_id' => $petugasId,
                    'ketua_id' => $user->getAuthIdentifier(),
                    'tanggal_pemeriksaan' => $tanggal,
                    'status' => $status,
                    'catatan_revisi' => $catatan,
                    'tanggal_verifikasi' => $now,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]],
                ['petugas_id', 'tanggal_pemeriksaan'],
                [
                    'ketua_id',
                    'status',
                    'catatan_revisi',
                    'tanggal_verifikasi',
                    'updated_at',
                ]
            );
    }
}
