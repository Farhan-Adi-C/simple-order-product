<?php

use App\Http\Controllers\AdminOrderController;
use App\Http\Controllers\AdminProductController;
use App\Http\Controllers\AuthAdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TagController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post("admin/login", [AuthAdminController::class, 'login']);
Route::post("admin/logout", [AuthAdminController::class, 'logout'])->middleware("auth:sanctum");
Route::get("admin/get", [AuthAdminController::class, 'getAdminLogin'])->middleware("auth:sanctum");

Route::get("admin/tag", [TagController::class, 'get']);
Route::post("admin/tag", [TagController::class, 'create']);
Route::get("admin/tag/{id}", [TagController::class, 'show']);
Route::put("admin/tag/{id}", [TagController::class, 'update']);
Route::delete("admin/tag/{id}", [TagController::class, 'delete']);

Route::post("admin/product", [AdminProductController::class, 'create']);
Route::get("admin/product", [AdminProductController::class, 'get']);
Route::get("admin/product/{id}", [AdminProductController::class, 'show']);
Route::put("admin/product/{id}", [AdminProductController::class, 'update']);
Route::delete("admin/product/{id}", [AdminProductController::class, 'delete']);

Route::get("admin/order", [AdminOrderController::class, 'getAllOrder']);
Route::get("admin/order/{id}", [AdminOrderController::class, 'getOrderById']);
Route::put("admin/order/{id}", [AdminOrderController::class, 'update']);


Route::post("register", [AuthController::class, 'register']);
Route::post("login", [AuthController::class, 'login']);
Route::post("logout", [AuthController::class, 'logout'])->middleware("auth:sanctum");
Route::get("me", [AuthController::class, 'me'])->middleware("auth:sanctum");

Route::post("product", [AdminProductController::class, 'create']);
Route::get("product", [AdminProductController::class, 'get']);
Route::get("product/{id}", [AdminProductController::class, 'show']);
Route::put("product/{id}", [AdminProductController::class, 'update']);
Route::delete("product/{id}", [AdminProductController::class, 'delete']);

Route::post("order", [OrderController::class, 'order'])->middleware("auth:sanctum");
Route::get("get-all-order", [OrderController::class, 'getAllOrder'])->middleware("auth:sanctum");
Route::get("get-order/{id}", [OrderController::class, 'getOrderById'])->middleware("auth:sanctum");



