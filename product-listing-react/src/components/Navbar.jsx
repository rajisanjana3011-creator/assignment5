import React from "react";

function Navbar({ cartCount }) {
    return (
        <nav className="bg-white shadow-md sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600">🛍 MyStore</h1>
                <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
                    <li className="hover:text-blue-500 cursor-pointer">Home</li>
                    <li className="hover:text-blue-500 cursor-pointer">Products</li>
                    <li className="hover:text-blue-500 cursor-pointer">About</li>
                </ul>
                <div className="relative cursor-pointer">🛒
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                        {cartCount}
                    </span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;