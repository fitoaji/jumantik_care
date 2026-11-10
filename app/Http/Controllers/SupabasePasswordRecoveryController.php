<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class SupabasePasswordRecoveryController extends Controller
{
    // Menampilkan halaman reset password
    public function show()
    {
        return Inertia::render('auth/ResetPassword', [
            'passwordRules' => 'min:8',
        ]);
    }

    // Mengirim email recovery melalui Supabase
    public function sendRecoveryEmail(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        $url = rtrim(config('services.supabase.url'), '/');
        $apiKey = config('services.supabase.anon_key');

        $redirectUrl = route('password.recovery');

        $response = Http::withHeaders([
            'apikey' => $apiKey,
        ])->post(
            $url . '/auth/v1/recover?redirect_to=' . urlencode($redirectUrl),
            [
                'email' => $request->email,
            ]
        );

        if (!$response->successful()) {
            return back()->withErrors([
                'email' => 'Gagal mengirim email recovery. Silakan coba lagi.',
            ]);
        }

        return back()->with(
            'status',
            'Link reset password berhasil dikirim ke email.'
        );
    }

    // Memperbarui password di Supabase Auth
    public function updatePassword(Request $request)
    {
        $request->validate([
            'access_token' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $url = rtrim(config('services.supabase.url'), '/');
        $apiKey = config('services.supabase.anon_key');

        $response = Http::withHeaders([
            'apikey' => $apiKey,
            'Authorization' => 'Bearer ' . $request->access_token,
        ])->put($url . '/auth/v1/user', [
            'password' => $request->password,
        ]);

        if (!$response->successful()) {
            return back()->withErrors([
                'password' => 'Gagal memperbarui password. Link mungkin sudah kedaluwarsa.',
            ]);
        }

        return redirect('/login')->with(
            'status',
            'Password berhasil diperbarui. Silakan login menggunakan password baru.'
        );
    }
}
