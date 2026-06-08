<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\UserController;    


Route::get('/tickets', [TicketController::class, 'index']);
Route::post('/tickets', [TicketController::class, 'store']);
Route::put('/tickets/{id}', [TicketController::class, 'update']);
Route::patch('/tickets/{id}/status', [TicketController::class, 'changeStatus']);
Route::patch('/tickets/{id}/assign', [TicketController::class, 'assignUser']);
Route::get('/tickets/search', [TicketController::class, 'search']);
Route::get('/tickets/statistics', [TicketController::class, 'statistics']);
Route::put('/tickets/{id}', [TicketController::class, 'update']);
Route::get('/users', [UserController::class, 'index']);