<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;

class AdminOrderController extends Controller
{
    public function getAllOrder() {
        $orders = Order::with("product", "user")->get();
        return response()->json($orders, 200);
    }

    public function getOrderById($id) {
        $order = Order::with("product", "user")->where("id", $id)->first();
        return response()->json($order, 200);

    }

    public function update(Request $request, $id) {
        $order = Order::where("id", $id)->first();
        $order->status_order = $request->status_order ?? $order->status_order;
        $order->status_payment = $request->status_payment ?? $order->status_payment;
        $order->save();

        return response()->json([
            "message" => "success update order"
        ]);
    }
}
