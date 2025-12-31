<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudioController;

Route::get('/', function () {
    return view('welcome');
});

// Main Studio Route (MVC Structure)
Route::get('/studio', [StudioController::class, 'index'])->middleware('auth')->name('studio');
Route::post('/studio/save', [StudioController::class, 'updateConfig'])->middleware('auth')->name('studio.save');
// Guest Route (Public Access)
Route::get('/guest/{roomId}', function ($roomId) {
    return view('guest', ['roomId' => $roomId]);
})->name('guest.join');


Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
