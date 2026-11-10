<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PemeriksaanApiController;
use App\Http\Controllers\Api\TokenController;

// API Pemeriksaan
Route::middleware('auth:sanctum')->group(function () {

    Route::get(
        '/pemeriksaan',
        [PemeriksaanApiController::class, 'index']
    );

    Route::post(
        '/pemeriksaan',
        [PemeriksaanApiController::class, 'store']
    );

    // Menghapus token aktif
    Route::delete(
        '/token',
        [TokenController::class, 'destroy']
    );
});
