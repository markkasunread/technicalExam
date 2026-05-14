<?php

use App\Http\Controllers\BooksController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/get-authors', [BooksController::class, 'getAuthors']);
Route::get('/get-books', [BooksController::class, 'getBooks']);

Route::post('/update-books', [BooksController::class, 'updateBooks']);

Route::post('/create-books', [BooksController::class, 'createBooks']);

Route::post('/delete-books', [BooksController::class, 'deleteBooks']);

Route::post('/create-authors', [BooksController::class, 'createAuthor']);


// getAuthors
