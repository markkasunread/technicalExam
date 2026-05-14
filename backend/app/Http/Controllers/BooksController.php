<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BooksController extends Controller
{
    public function getAuthors(){
       try {
         $author = DB::table("authors")->get();

         return response()->json([
            'status' => 'success',
            'authors' => $author
         ]);
       } catch (\Throwable $th) {
         return response()->json([
            'status' => false,
            'message' => $th->getMessage()
         ]);
       }
    }

    public function createAuthor(Request $request){
       try {
         $author = $request->input('authors');
         DB::table("authors")->insert($author);

         return response()->json([
            'status' => 'success',
         ]);
       } catch (\Throwable $th) {
         return response()->json([
            'status' => false,
            'message' => $th->getMessage()
         ]);
       }
    }

        // books

     public function createBooks(Request $request){
       try {
         $books = $request->input('books');
         DB::table("books")->insert($books);

         return response()->json([
            'status' => 'success',
         ]);
       } catch (\Throwable $th) {
         return response()->json([
            'status' => false,
            'message' => $th->getMessage()
         ]);
       }
    }

    public function deleteBooks(Request $request){
       try {
         $books = $request->input('books');
         $id = $request->input('id');
         DB::table("books")->where('id', $id)->delete($books);

         return response()->json([
            'status' => 'success',
         ]);
       } catch (\Throwable $th) {
         return response()->json([
            'status' => false,
            'message' => $th->getMessage()
         ]);
       }
    }

    public function updateBooks(Request $request){
       try {
         $books = $request->input('books');
         $id = $request->input('id');
         DB::table("books")->where('id', $id)->update($books);

         return response()->json([
            'status' => 'success',
         ]);
       } catch (\Throwable $th) {
         return response()->json([
            'status' => false,
            'message' => $th->getMessage()
         ]);
       }
    }





    public function getBooks(){
       try {
         $books = DB::table("books as b")
         ->join('authors as a', 'a.id', '=', 'b.author_id')
         ->select(
            'b.id',
            'b.title',
            'b.description',
            'b.published_date',
            'a.name',
            'a.country',
            'b.author_id',
         )
         ->get();

         return response()->json([
            'status' => 'success',
            'books' => $books
         ]);
       } catch (\Throwable $th) {
         return response()->json([
            'status' => false,
            'message' => $th->getMessage()
         ]);
       }
    }
}
