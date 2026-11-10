<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TokenController extends Controller
{
    /**
     * Membuat API Token untuk pengguna yang sedang login.
     */
    public function store(Request $request)
    {
        $user = $request->user();

        if (!$user || !method_exists($user, 'createToken')) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna tidak dapat membuat token.'
            ], 401);
        }

        $token = $user->createToken('jumantik-care-api');

        return response()->json([
            'success' => true,
            'message' => 'API token berhasil dibuat.',
            'data' => [
                'token' => $token->plainTextToken,
                'token_type' => 'Bearer'
            ]
        ], 201);
    }

    /**
     * Menghapus token yang sedang digunakan.
     */
    public function destroy(Request $request)
    {
        $user = $request->user();

        $token = $user?->currentAccessToken();

        if (!$token || !method_exists($token, 'delete')) {
            return response()->json([
                'success' => false,
                'message' => 'Token aktif tidak ditemukan.'
            ], 400);
        }

        $token->delete();

        return response()->json([
            'success' => true,
            'message' => 'Token berhasil dihapus.'
        ]);
    }
}
