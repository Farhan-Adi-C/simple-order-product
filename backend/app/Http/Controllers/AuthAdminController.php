<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthAdminController extends Controller
{
    public function login(Request $request) {
        $admin = User::where("email", $request->email)->first();
        if(!$admin || !Hash::check($request->password, $admin->password)) {
            return response()->json([
                "message" => "Email or password Incorrect"
            ], 401);
        }

        if($admin->role !== "admin") {
            return response()->json([
                "message" => "Not Admin"
            ], 401);
        }

        $token = $admin->createToken("admin_token")->plainTextToken;

        return response()->json([
            "message" =>"success",
            "token" => $token
        ], 200);
    }

    public function logout(Request $request) {
        $admin = $request->user();
        if(!$admin) {
            return response()->json([
                "message" => "token invalid"
            ], 401);
        }

        $admin->currentAccessToken()->delete();

        return response()->json([
            "message" => "logout successfull"
        ], 200);
    }

    public function getAdminLogin(Request $request) {
         $adminLogin = $request->user();
        if(!$adminLogin) {
            return response()->json([
                "message" => "token invalid"
            ]);
        }

        $admin = User::where("id", $adminLogin->id)->first();

        return response()->json($admin, 200);

    }
}
