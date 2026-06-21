<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TourController;
use App\Http\Middleware\EnsureAdmin;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public API Routes
|--------------------------------------------------------------------------
*/

Route::get('/helis', [TourController::class, 'index']);
Route::get('/helis/{slug}', [TourController::class, 'show']);

Route::post('/bookings', [App\Http\Controllers\Api\BookingController::class, 'store']);

Route::post('/auth/login', [AuthController::class, 'login']);

Route::get('/blog/posts', [App\Http\Controllers\Api\BlogController::class, 'index']);
Route::get('/blog/posts/{slug}', [App\Http\Controllers\Api\BlogController::class, 'show']);
Route::get('/blog/categories', [App\Http\Controllers\Api\BlogController::class, 'categories']);

Route::get('/cms/pages', [App\Http\Controllers\Api\CmsController::class, 'index']);
Route::get('/cms/pages/{slug}', [App\Http\Controllers\Api\CmsController::class, 'show']);

/*
|--------------------------------------------------------------------------
| Authenticated API Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function (): void {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/profile', [AuthController::class, 'profile']);
    Route::patch('/auth/profile', [AuthController::class, 'updateProfile']);
});

/*
|--------------------------------------------------------------------------
| Admin API Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', EnsureAdmin::class])->prefix('admin')->group(function (): void {
    Route::get('/dashboard', [App\Http\Controllers\Api\Admin\DashboardController::class, 'index']);

    Route::apiResource('tours', App\Http\Controllers\Api\Admin\TourController::class);
    Route::apiResource('blog-categories', App\Http\Controllers\Api\Admin\BlogCategoryController::class);
    Route::apiResource('blog-posts', App\Http\Controllers\Api\Admin\BlogPostController::class);
    Route::post('blog-posts/bulk-delete', [App\Http\Controllers\Api\Admin\BlogPostController::class, 'bulkDestroy']);
    Route::apiResource('pages', App\Http\Controllers\Api\Admin\PageController::class);
    Route::apiResource('bookings', App\Http\Controllers\Api\Admin\BookingController::class);
    Route::apiResource('users', App\Http\Controllers\Api\Admin\UserController::class);

    Route::get('/media', [App\Http\Controllers\Api\Admin\MediaController::class, 'index']);
    Route::post('/media', [App\Http\Controllers\Api\Admin\MediaController::class, 'store']);
    Route::delete('/media/{media}', [App\Http\Controllers\Api\Admin\MediaController::class, 'destroy']);
});
