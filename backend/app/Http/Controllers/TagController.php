<?php

namespace App\Http\Controllers;

use App\Models\Tag;
use Illuminate\Http\Request;

class TagController extends Controller
{
    public function create(Request $request)
    {
        Tag::create([
            "tag" => $request->tag
        ]);

        return response()->json([
            "message" => "succesfull"
        ], 200);
    }

    public function show(Request $request, $id)
    {
        $tag = Tag::where("id", $id)->first();
        if (!$tag) {
            return response()->json([
                "message" => "Tag not found"
            ], 401);
        }

        return response()->json($tag, 200);
    }

    public function update(Request $request, $id)
    {
        $tag = Tag::where("id", $id)->first();
        if (!$tag) {
            return response()->json([
                "message" => "Tag not found"
            ], 401);
        }
        
        Tag::where("id", $id)->update([
            "tag" => $request->tag
        ]);

        return response()->json([
            "message" => "update successfull"
        ], 200);
    }

    public function delete($id)
    {
        $tag = Tag::where("id", $id)->first();
        if (!$tag) {
            return response()->json([
                "message" => "Tag not found"
            ], 401);
        }

        $tag->delete();

        return response()->json([
            "message" => "delete successfull"
        ], 200);
    }

    public function get()
    {
        $tags = Tag::all();

        return response()->json($tags, 200);
    }
}
