import React from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navItems = [
  { label: "Our Concierge", href: "/contactus" },
  { label: "About Us", href: "/aboutus" },
  { label: "Exclusives", href: "/package" },
  { label: "Get Upgraded", href: "#subscription-modal" },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 z-[99] ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed inset-0 z-[999999999] bg-black/60 backdrop-blur-md transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative flex flex-col items-center justify-center h-full p-6">
          <button
            onClick={onClose}
            className="absolute text-white top-6 right-6 hover:text-gray-300"
          >
            <X size={32} />
          </button>

          <nav className="space-y-12">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`block text-4xl font-light text-center  transition-colors hover:text-gray-300 ${
                  item.label === "Get Upgraded"
                    ? "text-[#FF0042]"
                    : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
