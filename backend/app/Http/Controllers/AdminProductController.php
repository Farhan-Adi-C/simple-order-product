<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class AdminProductController extends Controller
{
    public function create(Request $request) {

    $imagePath= null;
        if($request->hasFile("image")) {
        $imagePath = $request->file("image")->store("product", 'public');
        }
       $product = Product::create([
        "name" =>$request->name,
        "description" => $request->description,
        "stock" => $request->stock,
        "price" => $request->price,
        'image' => $imagePath
       ]);

       if($request->tags) {
           $product->tag()->sync($request->tags);
           $product->save();
       }

       return response()->json([
        "message" => "successfull"
       ], 200);
    }

    public function show(Request $request, $id) {
        $product = Product::with("tag")->where("id", $id)->first();

        return response()->json($product, 200);
    }

    public function get() {
        $products = Product::with("tag")->get();

        return response()->json($products, 200);
    }

    public function update(Request $request, $id) {
        $product = Product::where("id", $id)->first();
        $product->name = $request->name ?? $product->name;
        $product->description = $request->description ?? $product->description;
        $product->stock = $request->stock ?? $product->stock;
        $product->price = $request->price ?? $product->price;

        $imagePath = $product->image;
        if($request->hasFile("image")) {
        $imagePath = $request->file("image")->store("product", 'public');
        }

        $product->image = $imagePath;
        $product->save();
        $product->tag()->sync($request->tags);

        return response()->json([
            "messsage" => "update successfull"
        ], 200);
    }

    public function delete($id) {
        Product::where("id", $id)->delete();

        return response()->json([
            "messsage" => "delete successfull"
        ], 200);
    }


}
