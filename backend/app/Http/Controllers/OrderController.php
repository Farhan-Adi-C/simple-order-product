<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function order(Request $request) {
        $userLogin = $request->user();

        $product = Product::where("id", $request->product_id)->first();

        $order = Order::with("product")->create([
            "user_id" => $userLogin->id,
            "product_id" => $request->product_id,
            "address" => $request->address,
            "amount" => $request->amount,
            "total_price" => $request->amount * $product->price,
        ]);

        return response()->json([
            "message" => "success",
            "order" => $order
        ], 200);
    }

    public function getAllOrder(Request $request) {
        $userLogin = $request->user();

        $orders = Order::with("product")->where("user_id", $userLogin->id)->get();
        return response()->json($orders);
    }

    public function getOrderById(Request $request, $id) {
        $userLogin = $request->user();

        $order = Order::with("product")->where("id", $id)->first();

        return response()->json($order);

    }
}
