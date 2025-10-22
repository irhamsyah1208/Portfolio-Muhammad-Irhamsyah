'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    // Tutup menu otomatis setelah klik link di mobile
    useEffect(() => {
        const links = document.querySelectorAll('#mobile-menu a')
        links.forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false))
        })
    }, [])

    return (
        <>
            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-gradient-to-r from-purple-900/50 to-gray-900/50 border-b border-white/10">
                {/* Logo */}
                <div className="flex items-center gap-1 font-bold text-xl text-white">
                    <span className="text-purple-400">✦</span> IRHAM
                </div>

                {/* Menu (Desktop) */}
                <div className="hidden md:flex items-center justify-center bg-white/10 backdrop-blur-lg rounded-full">
                    <a
                        href="#home"
                        className="px-5 py-2 rounded-full text-white hover:bg-white hover:text-black font-medium transition"
                    >
                        HOME
                    </a>
                    <a
                        href="#about"
                        className="px-5 py-2 rounded-full text-white hover:bg-white hover:text-black font-medium transition"
                    >
                        ABOUT
                    </a>
                    <a
                        href="#service"
                        className="px-5 py-2 rounded-full text-white hover:bg-white hover:text-black font-medium transition"
                    >
                        SERVICE
                    </a>
                    <a
                        href="#contact"
                        className="px-5 py-2 rounded-full text-white hover:bg-white hover:text-black font-medium transition"
                    >
                        CONTACT
                    </a>
                </div>

                {/* Button (Desktop) */}
                <div className="hidden md:block">
                    <button
                        onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
                        className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-purple-500 hover:text-white transition"
                    >
                        Hire Me
                    </button>
                </div>

                {/* Hamburger (Mobile) */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-white focus:outline-none z-[60]"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-8 h-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                        />
                    </svg>
                </button>
            </nav>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                className={`fixed top-[70px] left-0 w-full flex-col md:hidden bg-white/10 backdrop-blur-lg text-white rounded-lg mx-auto p-6 space-y-4 z-40 transition-all duration-300 ${menuOpen ? 'flex' : 'hidden'
                    }`}
            >
                <a
                    href="#home"
                    className="block px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
                >
                    HOME
                </a>
                <a
                    href="#about"
                    className="block px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
                >
                    ABOUT
                </a>
                <a
                    href="#service"
                    className="block px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
                >
                    SERVICE
                </a>
                <a
                    href="#contact"
                    className="block px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
                >
                    CONTACT
                </a>

                <button
                    onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
                    className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-purple-500 hover:text-white transition w-full"
                >
                    Hire Me
                </button>
            </div>
        </>
    )
}
