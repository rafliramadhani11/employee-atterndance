<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware(['guest'])->group(function () {
    // LANDING PAGE
    Route::inertia('/', 'welcome')->name('welcome');

    Route::controller(AuthController::class)->group(function () {
        // LOGIN
        Route::inertia('/login', 'auth/login')->name('login');
        Route::post('/login', 'login')->name('auth.login');

        // REGISTER
        Route::inertia('/register', 'auth/register')->name('register');
        Route::post('/register', 'store')->name('auth.register');
    });
});

Route::prefix('app')->middleware(['auth'])->group(function () {
    // LOGOUT
    Route::post('/logout', [AuthController::class, 'logout'])->name('auth.logout');

    // DASHBOARD
    Route::inertia('dashboard', 'app/dashboard')->name('dashboard');

    // USER
    Route::prefix('user')->controller(UserController::class)->group(function () {
        Route::get('index', 'index')->name('user.index');
    });

    // ROLES
    Route::prefix('role')->controller(RoleController::class)->group(function () {
        Route::get('index', 'index')->name('role.index');
        Route::get('create', 'create')->name('role.create');
    });
});
