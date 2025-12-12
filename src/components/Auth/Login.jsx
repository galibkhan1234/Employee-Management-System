import React, { useState } from "react";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    if (typeof onLogin === "function") onLogin(email, password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-linear-to-r from-blue-50 via-purple-500 to-indigo-600 p-4">

      {/* Main Card */}
      <div className="backdrop-blur-xl bg-white/20 border border-emerald-600
       shadow-2xl p-8 rounded-3xl w-full max-w-sm">

        {/* Header */}
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-6 drop-shadow-lg">
          Welcome Back ✨
        </h2>

        {/* Form */}
        <form onSubmit={submitHandler} className="flex flex-col gap-5">

          {/* Email */}
          <div>
            <label className="text-black font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full mt-1 px-4 py-2 rounded-xl bg-white/40 border border-blue-900 
              text-black placeholder-black/70 focus:ring-2 focus:ring-purple-300 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-black font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full mt-1 px-4 py-2 rounded-xl bg-white/40 border border-blue-900
              text-black placeholder-black/70 focus:ring-2 focus:ring-purple-300 focus:outline-none"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="bg-white/80 text-indigo-900 font-bold py-2 rounded-xl
            hover:bg-blue-600 hover:text-white transition shadow-lg"
          >
            Login
          </button>
        </form>

        {/* Extra Options */}
        <div className="text-center mt-5">
          <p className="text-white/80 text-sm">
            Forgot password?{" "}
            <span className="text-white font-semibold cursor-pointer hover:underline">
              Reset
            </span>
          </p>
          <p className="text-black text-sm mt-2">
            New here?{" "}
            <span className="text-black font-semibold cursor-pointer hover:underline">
              Create Account
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;