// gymApp/src/components/LoginPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import * as jwt_decode from "jwt-decode";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface GoogleTokenPayload {
  email: string;
  name: string;
  sub: string;
  picture?: string;
}

const LoginPage = () => {
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ---------------- Email/Password login ----------------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || "Login failed");
    }
  };

  // ---------------- Google login ----------------
  const handleGoogleLogin = async (credentialResponse: any) => {
    try {
      const token = credentialResponse.credential;
      if (!token) throw new Error("No Google token found");

      // Decode Google ID token
      const decoded = jwt_decode.default<GoogleTokenPayload>(token);
      console.log("Google user info:", decoded);

      // Send token to backend for authentication
      const res = await axios.post("http://localhost:3000/auth/google", { token });

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error("Google login error:", err);
      setError("Google login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 px-4">
      <h2 className="text-3xl font-bold text-orange-400">Login</h2>
      <p className="text-gray-600">Sign in to access your dashboard</p>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      {/* Email/Password Form */}
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 w-full max-w-sm bg-white p-6 rounded-lg shadow-md"
      >
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="bg-orange-400 hover:bg-orange-500 text-white">
          Sign In
        </Button>
      </form>

      <div className="text-gray-500">or</div>

      {/* Google Sign-In */}
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => setError("Google login failed")}
        />
      </GoogleOAuthProvider>
    </div>
  );
};

export default LoginPage;
