<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Product;
use App\Http\Controllers\Productcontroller;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/products',[productcontroller::class,'index']);
Route::get('/products/{id}',[productcontroller::class,'show']);
Route::post('/products',[productcontroller::class,'store']);
Route::put('/products/{id}',[productcontroller::class,'update']);
Route::delete('/products/{id}',[productcontroller::class,'destroy']);
