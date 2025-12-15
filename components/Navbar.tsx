import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Left: Logo + Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-lg shadow-md">
            💬
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Feedback Board
          </h1>
        </div>

        {/* Right: Action Button */}
        <Link
          href="/create"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium shadow transition-all"
        >
          ➕ Create Feedback
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
