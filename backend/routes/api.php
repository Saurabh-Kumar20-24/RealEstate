<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RealEstateController;



Route::apiResource('real-estates', RealEstateController::class);