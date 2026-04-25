"use client";

import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-[#202124] flex items-center justify-center px-4 relative">
      
      {/* Card */}
      <div className="w-full max-w-5xl bg-[#0b0b0b] rounded-2xl p-6 md:p-12 flex flex-col md:flex-row gap-10 shadow-xl">
        
        {/* Left Section */}
        <div className="flex-1 text-white">
          <div className="flex items-center gap-3 mb-8">
            <img
              src="https://www.gstatic.com/images/branding/googlelogo/1x/googlelogo_light_color_92x30dp.png"
              alt="Google"
              className="h-6 w-auto"
            />
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold mb-3">
            Sign in
          </h1>

          <p className="text-gray-400 text-sm md:text-base">
            to continue to Gmail
          </p>
        </div>

        {/* Right Section */}
        <div className="flex-1 text-white flex flex-col justify-center">
          
          {/* Input */}
          <input
            type="text"
            placeholder="Email or phone"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border border-gray-600 rounded-md px-4 py-3 text-sm md:text-base focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />

          {/* Forgot */}
          <button className="text-blue-400 text-sm mt-3 text-left hover:underline">
            Forgot email?
          </button>

          {/* Info text */}
          <p className="text-gray-400 text-sm mt-6 leading-relaxed">
            Not your computer? Use Guest mode to sign in privately.
            <span className="text-blue-400 ml-1 cursor-pointer hover:underline">
              Learn more
            </span>
          </p>

          {/* Actions */}
          <div className="flex items-center justify-between mt-10">
            <button className="text-blue-400 text-sm hover:underline">
              Create account
            </button>

            <button className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-full text-sm md:text-base font-medium transition">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 flex flex-col md:flex-row items-center justify-between px-6 text-gray-400 text-xs md:text-sm gap-3 md:gap-0">
        <span>English (United States)</span>

        <div className="flex gap-6">
          <span className="cursor-pointer hover:underline">Help</span>
          <span className="cursor-pointer hover:underline">Privacy</span>
          <span className="cursor-pointer hover:underline">Terms</span>
        </div>
      </div>
    </div>
  );
}