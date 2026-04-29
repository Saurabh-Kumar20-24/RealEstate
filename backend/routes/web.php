<?php

use App\Http\Controllers\RealEstateController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// Route::get('/real-estate/',[RealEstateController::class,'index']);
// Route::get('/real-estate/{id}',[RealEstateController::class,'show']);
// Route::get('/real-estate/create',[RealEstateController::class, 'create']);
// Route::post('/real-estate/',[RealEstateController::class, 'store']);
// Route::delete('/real-estate/{id}',[RealEstateController::class, 'destroy']);
// Route::put('/real-estate/{id}',[RealEstateController::class, 'update']);
