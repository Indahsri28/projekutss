<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ArticleController extends Controller
{
    public function index()
    {
        try {
            $articles = Article::latest()->get();
            return response()->json($articles, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function show($id)
    {
        try {
            $article = Article::findOrFail($id);
            return response()->json($article, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Artikel tidak ditemukan'], 404);
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'   => 'required|string|max:255',
            'content' => 'required',
            'image'   => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'author'  => 'nullable|string'
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('articles', 'public');
        }

        $article = Article::create($data);
        return response()->json($article, 201);
    }

    public function update(Request $request, $id)
    {
        $article = Article::findOrFail($id);

        // Menggunakan input() agar tidak merah di VS Code
        $article->title   = $request->input('title', $article->title);
        $article->content = $request->input('content', $article->content);
        $article->author  = $request->input('author', $article->author);

        if ($request->hasFile('image')) {
            if ($article->image) {
                Storage::disk('public')->delete($article->image);
            }
            $article->image = $request->file('image')->store('articles', 'public');
        }

        $article->save();
        return response()->json($article, 200);
    }

    public function destroy($id)
    {
        $article = Article::findOrFail($id);
        
        if ($article->image) {
            Storage::disk('public')->delete($article->image);
        }

        $article->delete();
        return response()->json(['message' => 'Artikel berhasil dihapus']);
    }
}