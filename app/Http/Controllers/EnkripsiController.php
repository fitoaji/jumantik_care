<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class EnkripsiController extends Controller
{
    // Menampilkan halaman pengujian enkripsi
    public function index()
    {
        return Inertia::render('Enkripsi/Index', [
            'hasil' => null,
        ]);
    }

    // Mengenkripsi dan menyimpan data
    public function store(Request $request)
    {
        $validated = $request->validate([
            'teks' => ['required', 'string', 'max:2000'],
        ]);

        // Proses enkripsi menggunakan Laravel Crypt
        $teksAsli = $validated['teks'];
        $teksTerenkripsi = Crypt::encryptString($teksAsli);

        // Menyimpan ciphertext ke Supabase
        $id = DB::connection('supabase')
            ->table('uji_enkripsi')
            ->insertGetId([
                'data_terenkripsi' => $teksTerenkripsi,
                'created_at' => now(),
            ], 'id');

        return redirect()
            ->route('enkripsi.show', $id)
            ->with('success', 'Data berhasil dienkripsi dan disimpan.');
    }

    // Mengambil data dan melakukan dekripsi
    public function show($id)
    {
        $data = DB::connection('supabase')
            ->table('uji_enkripsi')
            ->where('id', $id)
            ->first();

        abort_if(!$data, 404, 'Data tidak ditemukan.');

        // Mengembalikan ciphertext ke teks asli
        $teksAsli = Crypt::decryptString(
            $data->data_terenkripsi
        );

        return Inertia::render('Enkripsi/Index', [
            'hasil' => [
                'id' => $data->id,
                'ciphertext' => $data->data_terenkripsi,
                'plaintext' => $teksAsli,
            ],
            'success' => session('success'),
        ]);
    }
}
