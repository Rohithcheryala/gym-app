// gymApp/src/components/LoginPage.tsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface GoogleTokenPayload {
  email: string;
  name: string;
  sub: string;
  picture?: string;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("signup"); // Default tab: signup

  // Common states
  const [error, setError] = useState("");

  // Signin form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup form
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");

  // ---------------- Email/Password Signin ----------------
  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  try {
    const res = await axios.post("http://localhost:3000/signin", {
      email,
      password,
    });

    if (res.data.error) {
      setError(res.data.error);
      return;
    }

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    navigate("/dashboard");
    window.location.reload(); // force header refresh
  } catch (err: any) {
    console.error(err);
    setError(err.response?.data?.error || "Login failed");
  }
};


  // ---------------- Email/Password Signup ----------------
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/signup", {
        name: signupName,
        email: signupEmail,
        password: signupPassword,
        whatsappNumber,
      });

      alert("Signup successful! Please login now.");
      setTab("signin");
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  // ---------------- Google login ----------------
  const handleGoogleLogin = async (credentialResponse: any) => {
    try {
      const token = credentialResponse.credential;
      if (!token) throw new Error("No Google token found");

      const decoded = jwtDecode<GoogleTokenPayload>(token);
      console.log("Google user info:", decoded);

      const res = await axios.post("http://localhost:3000/admin-signin", {
        credential: token,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      console.error("Google login error:", err);
      setError("Google login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center text-orange-500 mb-4">
          Welcome to Gym App
        </h2>
        <p className="text-center text-gray-600 mb-4">
          {tab === "signup"
            ? "Create your account to get started"
            : "Login to access your dashboard"}
        </p>

        {error && (
          <div className="text-red-600 text-sm bg-red-100 border border-red-200 rounded-md px-3 py-2 mb-3">
            {error}
          </div>
        )}

        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger value="signup" className="cursor-pointer">Sign Up</TabsTrigger>
            <TabsTrigger value="signin" className="cursor-pointer">Sign In</TabsTrigger>
          </TabsList>

          {/* ---------------- SIGN UP ---------------- */}
          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="flex flex-col gap-3">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="signupEmail">Email</Label>
                <Input
                  id="signupEmail"
                  type="email"
                  placeholder="Enter your email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="signupPassword">Password</Label>
                <Input
                  id="signupPassword"
                  type="password"
                  placeholder="Create a password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="whatsapp">WhatsApp Number</Label>
                <Input
                  id="whatsapp"
                  placeholder="Enter your WhatsApp number"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  required
                />
              </div>

              <Button
                type="submit"
                className="bg-orange-500 cursor-pointer hover:bg-orange-600 text-white font-semibold"
              >
                Sign Up
              </Button>
            </form>
          </TabsContent>

          {/* ---------------- SIGN IN ---------------- */}
          <TabsContent value="signin">
            <form onSubmit={handleLogin} className="flex flex-col gap-3">
              <div>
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

              <div>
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

              <Button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold"
              >
                Sign In
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        {/* Google Login */}
        <div className="flex items-center gap-2 mt-5">
          <div className="flex-grow h-px bg-gray-300" />
          <span className="text-gray-500 text-sm">or</span>
          <div className="flex-grow h-px bg-gray-300" />
        </div>

        <div className="flex justify-center mt-4">
          <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => setError("Google login failed")}
              useOneTap
            />
          </GoogleOAuthProvider>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
