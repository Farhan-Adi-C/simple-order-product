<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request) {
        $checkUser = User::where("email", $request->email)->first();

        if($checkUser) {
            return response()->json([
                "message" => "email has been used in other user"
            ], 401);
        }

        User::create([
            "name" => $request->name,
            "email" => $request->email,
            "password" => bcrypt($request->password),

        ]);

        return response()->json([
            "message" => "success"
        ], 200);
    }

    public function login(Request $request) {
                $user = User::where("email", $request->email)->first();
                if(!$user || !Hash::check($request->password, $user->password)) {
                    return response()->json([
                        "message" => "email or password incorrect"
                    ], 401);
                }


                $token = $user->createToken("token")->plainTextToken;
                return response()->json([
                    "message" => "login success",
                    "token" => $token
                ], 200);

    }

    public function logout(Request $request) {
        $user = $request->user();
        $user->currentAccessToken()->delete();

        return response()->json([
            "message" => "logout success"
        ], 200);
    }

    public function me(Request $request) {
        $userLogin = $request->user();
        $user = User::where("id", $userLogin->id)->first();
        return response()->json($user, 200);
    }
}
