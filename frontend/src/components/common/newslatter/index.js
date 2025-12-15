"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

function NewsLetter() {
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState("");

  const handleSubmit = () => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", { email, destination });
  };

  return (
    <div
      id="subscription-modal"
      style={{ scrollMarginTop: "60px" }}
      className=" flex items-center justify-center border border-[#FF0042] rounded-lg"
    >
      <div className="w-full p-2 overflow-hidden shadow-xl rounded-2xl md:p-4">
        <div className="flex flex-col md:flex-row">
          {/* Left Content */}
          <div className="flex flex-col justify-center w-full p-6 text-center md:w-1/2 md:p-12">
            <div className="flex items-center gap-2 ">
              <Sparkles className="w-6 h-6 text-[#FF0042]" />
              <h2 className="w-full text-2xl font-light text-center md:text-3xl font-playfair">
                You have Been
              </h2>
            </div>
            <h1 className="mb-2 text-4xl italic font-bold text-[#FF0042] md:text-5xl font-playfair">
              Upgraded!
            </h1>
            <p className="mb-8 text-[10px] text-gray-600  font-dmSans">
              Because your travels deserve first-class perks.
            </p>
            <p className="mb-8 text-[14px] text-gray-700 ">
              Get insider access to curated experiences, exclusive deals, and
              first-class perks—delivered straight to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 transition-colors border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF0042] max-md:placeholder:text-sm"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Your dream destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-3 transition-colors border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF0042] max-md:placeholder:text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 font-medium text-white transition-colors bg-[#FF0042] rounded-lg hover:bg-[#971b3c]"
              >
                Get Upgraded!
              </button>
            </form>
          </div>

          {/* Right Image */}
          <div className="relative w-full md:w-1/2 aspect-[575/394] rounded-xl overflow-hidden">
            <img
              src="/homepage/modal.png"
              alt="Luxury hotel experience"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsLetter;
