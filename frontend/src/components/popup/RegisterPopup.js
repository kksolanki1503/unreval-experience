"use client";
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const NewsletterSignup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    phoneNumber: "",
    destination: "",
  });

  useEffect(() => {
    // Show modal on component mount with a slight delay for better UX
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    handleClose();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  console.log(isVisible, "isVisible");
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out bg-black bg-opacity-50 animate-fadeIn z-[9999999999999]">
      <div className="relative flex w-full max-w-4xl overflow-hidden bg-[#fffcf2] rounded-lg animate-slideUp">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute text-gray-600 transition-colors top-4 right-4 hover:text-gray-800"
        >
          <X size={24} />
        </button>

        {/* Image section */}
        <div className="hidden w-1/2 py-8 pl-8 md:block">
          <img
            src="/homepage/modal.png"
            alt="Venice canal with boats and historic buildings"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Form section */}
        <div className="relative flex flex-col justify-center w-full p-8 text-center md:w-1/2">
          <button
            onClick={() => setIsVisible(false)}
            className="absolute text-gray-400 right-4 top-4 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="mb-2 text-center font-playfair">
            <h2 className="font-serif text-4xl md:text-5xl ">You have Been</h2>
            <div className="font-serif text-4xl md:text-5xl italic text-[#FF0042]">
              Upgraded!
            </div>
          </div>

          <div className="mb-6 rounded-lg ">
            <p className="text-[12px] font-dmSans text-gray-700">
              Because your travels deserve first-class perks.
            </p>
          </div>

          <p className="mb-6 text-gray-600 text-[13px] md:text-[14px]">
            Get insider access to curated experiences, exclusive deals, and
            first-class perks—delivered straight to your inbox.
          </p>

          <form className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0042] focus:border-transparent bg-transparent max-md:placeholder:text-sm"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Your Dream Destination"
                className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0042] focus:border-transparent bg-transparent max-md:placeholder:text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 font-semibold text-white transition-colors bg-[#FF0042] rounded-lg hover:bg-[#d42a58]"
            >
              Get Bumped!
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Add custom animation keyframes

export default NewsletterSignup;
