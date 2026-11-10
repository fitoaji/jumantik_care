<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        $role = (string) ($user->role ?? 'petugas');

        abort_unless(
            in_array($role, [
                'petugas',
                'ketua_jumantik',
                'koordinator'
            ], true),
            403
        );

        $stats = [
            'rumah' => 0,
            'pemeriksaan' => 0,
            'jentik_positif' => 0,
            'tindak_lanjut_belum' => 0,
            'petugas' => 0,
            'wilayah_rw' => 0,
        ];

        $recent = [];
        $connected = false;
        $error = null;

        try {
            $db = DB::connection('supabase');

            $houses = $db->table('rumah');
            $checks = $db->table('pemeriksaan');
            $followUps = $db->table('tindak_lanjut');

            if ($role === 'petugas') {

                $checks->where(
                    'petugas_id',
                    $user->getAuthIdentifier()
                );

                $houses
                    ->where('wilayah_id', $user->wilayah_id)
                    ->where('status_aktif', true);

                $stats['rumah'] = (clone $houses)->count();

                $stats['pemeriksaan'] = (clone $checks)->count();

                $stats['jentik_positif'] = (clone $checks)
                    ->where('hasil_jentik', 'positif')
                    ->count();

                $recent = (clone $checks)
                    ->orderByDesc('tanggal_pemeriksaan')
                    ->limit(8)
                    ->get()
                    ->all();

            } elseif ($role === 'ketua_jumantik') {

                abort_unless(
                    $user->rw_id,
                    403,
                    'Akun Ketua Jumantik belum memiliki RW.'
                );

                $rwId = $user->rw_id;

                $wilayahIds = $db->table('wilayah')
                    ->where('rw_id', $rwId)
                    ->pluck('id');

                $houses->whereIn('wilayah_id', $wilayahIds);

                $checks->whereIn('rumah_id', function ($query) use ($wilayahIds) {
                    $query->select('id')
                        ->from('rumah')
                        ->whereIn('wilayah_id', $wilayahIds);
                });

                $stats['rumah'] = (clone $houses)->count();

                $stats['pemeriksaan'] = (clone $checks)->count();

                $stats['jentik_positif'] = (clone $checks)
                    ->where('hasil_jentik', 'positif')
                    ->count();

                $stats['petugas'] = $db->table('profiles')
                    ->where('role', 'petugas')
                    ->whereIn('wilayah_id', $wilayahIds)
                    ->count();

                $recent = (clone $checks)
                    ->orderByDesc('tanggal_pemeriksaan')
                    ->limit(8)
                    ->get()
                    ->all();

            } else {

                $stats['rumah'] = (clone $houses)->count();

                $stats['pemeriksaan'] = (clone $checks)->count();

                $stats['jentik_positif'] = (clone $checks)
                    ->where('hasil_jentik', 'positif')
                    ->count();

                $stats['petugas'] = $db->table('profiles')
                    ->where('role', 'petugas')
                    ->count();

                $stats['wilayah_rw'] = $db->table('wilayah_rw')
                    ->count();

                $recent = (clone $checks)
                    ->orderByDesc('tanggal_pemeriksaan')
                    ->limit(8)
                    ->get()
                    ->all();
            }

            // ==================================
            // TINDAK LANJUT
            // ==================================

            $followQuery = $followUps->where(
                'status',
                'belum_ditangani'
            );

            if ($role === 'petugas') {

                $followQuery->whereIn(
                    'pemeriksaan_id',
                    function ($query) use ($user) {
                        $query->select('id')
                            ->from('pemeriksaan')
                            ->where(
                                'petugas_id',
                                $user->getAuthIdentifier()
                            );
                    }
                );

            } elseif ($role === 'ketua_jumantik') {

                $rwId = $user->rw_id;

                $followQuery->whereIn(
                    'pemeriksaan_id',
                    function ($query) use ($rwId) {
                        $query->select('p.id')
                            ->from('pemeriksaan as p')
                            ->join(
                                'rumah as r',
                                'r.id',
                                '=',
                                'p.rumah_id'
                            )
                            ->join(
                                'wilayah as w',
                                'w.id',
                                '=',
                                'r.wilayah_id'
                            )
                            ->where('w.rw_id', $rwId);
                    }
                );
            }

            $stats['tindak_lanjut_belum'] = $followQuery->count();

            $connected = true;

        } catch (Throwable $exception) {

            report($exception);

            $error = 'Data Supabase belum dapat dimuat. Periksa konfigurasi koneksi database dan hak akses.';
        }

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'role' => $role,

            'roleLabel' => match ($role) {
                'koordinator' => 'Koordinator Jumantik',
                'ketua_jumantik' => 'Ketua Jumantik',
                default => 'Petugas Jumantik',
            },

            'supabaseConnected' => $connected,
            'connectionMessage' => $error,
            'recent' => $recent,
        ]);
    }
}
