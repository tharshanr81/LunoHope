"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">
                        HelpConnect
                    </h1>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-8 items-center">

                        <a
                            href="#"
                            className="text-gray-700 font-medium hover:text-blue-600 transition"
                        >
                            Home
                        </a>

                        <a
                            href="/browse"
                            className="text-gray-700 font-medium hover:text-blue-600 transition"
                        >
                            Browse
                        </a>

                        <a
                            href="#"
                            className="text-gray-700 font-medium hover:text-blue-600 transition"
                        >
                            About
                        </a>

                        <button className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition">
                            Login
                        </button>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                </div>
                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pb-6">

                        <div className="flex flex-col gap-4">

                            <a href="#" className="text-gray-700 font-medium">
                                Home
                            </a>

                            <a href="/browse" className="text-gray-700 font-medium">
                                Browse
                            </a>

                            <a href="#" className="text-gray-700 font-medium">
                                About
                            </a>

                            <button className="bg-black text-white px-5 py-3 rounded-xl w-full">
                                Login
                            </button>

                        </div>

                    </div>
                )}

            </div>

        </nav>
    );
}