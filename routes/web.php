<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PemeriksaanController;
use App\Http\Controllers\KetuaJumantikController;
use App\Http\Controllers\SupabasePasswordRecoveryController;

Route::inertia('/', 'Welcome')->name('home');

// ==========================================
// SUPABASE PASSWORD RECOVERY
// ==========================================

Route::get('/password/recovery', [
    SupabasePasswordRecoveryController::class,
    'show'
])->name('password.recovery');

Route::post('/password/recovery/email', [
    SupabasePasswordRecoveryController::class,
    'sendRecoveryEmail'
])->name('password.recovery.email');

Route::post('/password/recovery/update', [
    SupabasePasswordRecoveryController::class,
    'updatePassword'
])->name('password.recovery.update');

// ==========================================
// AUTHENTICATED ROUTES
// ==========================================

Route::middleware(['auth'])->group(function () {

    // Dashboard
    Route::get(
        '/dashboard',
        DashboardController::class
    )->name('dashboard');

    // Pemeriksaan
    Route::get(
        '/pemeriksaan',
        [PemeriksaanController::class, 'index']
    )->name('pemeriksaan.index');

    Route::get(
        '/pemeriksaan/create',
        [PemeriksaanController::class, 'create']
    )->name('pemeriksaan.create');

    Route::post(
        '/pemeriksaan',
        [PemeriksaanController::class, 'store']
    )->name('pemeriksaan.store');

    // Perbaikan laporan Petugas
    Route::get(
        '/pemeriksaan/revisi/{tanggal}',
        [PemeriksaanController::class, 'editRevision']
    )->name('pemeriksaan.revisi.edit');

    Route::put(
        '/pemeriksaan/revisi',
        [PemeriksaanController::class, 'updateRevision']
    )->name('pemeriksaan.revisi.update');

    // ======================================
    // KETUA JUMANTIK
    // ======================================

    Route::prefix('ketua')
        ->name('ketua.')
        ->group(function () {

            Route::get(
                '/laporan',
                [KetuaJumantikController::class, 'index']
            )->name('laporan.index');

            Route::post(
                '/laporan/setujui',
                [KetuaJumantikController::class, 'approve']
            )->name('laporan.approve');

            Route::post(
                '/laporan/revisi',
                [KetuaJumantikController::class, 'revise']
            )->name('laporan.revise');
        });
});

require __DIR__.'/settings.php';
