<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\QuizController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Home Endpoint
Route::get('/home', [HomeController::class, 'index']);

// Product & Category Endpoints
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/categories', [ProductController::class, 'categories']);
Route::get('/products/{slug}', [ProductController::class, 'show']);

// Checkout & Promo Validation Endpoints
Route::post('/orders', [OrderController::class, 'store']);
Route::get('/orders/{code}', [OrderController::class, 'show']);
Route::post('/promos/validate', [OrderController::class, 'validatePromo']);

// Recommendation Quiz Endpoints
Route::get('/quiz/questions', [QuizController::class, 'questions']);
Route::post('/quiz/calculate', [QuizController::class, 'calculate']);
