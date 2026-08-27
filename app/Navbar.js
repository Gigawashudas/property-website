'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }

        return localStorage.getItem('theme') === 'dark';
    });

    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const root = document.documentElement;

        if (darkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    function toggleDarkMode() {
        setDarkMode((prev) => !prev);
    }

    function handleListingsClick() {
        setMenuOpen(false);
        window.location.href = '/listings';
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
            <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="text-xl font-bold tracking-tight text-slate-900 dark:text-white"
                >
                    Prime<span className="text-emerald-600">Estate</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">

                    <button
                        type="button"
                        onClick={handleListingsClick}
                        className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
                    >
                        Listings
                    </button>

                    <Link
                        href="/about"
                        className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
                    >
                        About
                    </Link>

                    <Link
                        href="/contact"
                        className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
                    >
                        Contact
                    </Link>
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-3">

                    <button
                        type="button"
                        onClick={toggleDarkMode}
                        aria-label="Toggle dark mode"
                        className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        {darkMode ? '☀️' : '🌙'}
                    </button>

                    <a
                        href="https://wa.me/8801810013848"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
                    >
                        Get in Touch
                    </a>
                </div>

                {/* Mobile Actions */}
                <div className="md:hidden flex items-center gap-2">

                    <button
                        type="button"
                        onClick={toggleDarkMode}
                        aria-label="Toggle dark mode"
                        className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        {darkMode ? '☀️' : '🌙'}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>

                </div>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                    <div className="max-w-6xl mx-auto px-4 py-4 space-y-1">

                        <button
                            type="button"
                            onClick={handleListingsClick}
                            className="w-full text-left px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
                        >
                            Listings
                        </button>

                        <Link
                            href="/about"
                            onClick={closeMenu}
                            className="block px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
                        >
                            About
                        </Link>

                        <Link
                            href="/contact"
                            onClick={closeMenu}
                            className="block px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
                        >
                            Contact
                        </Link>

                        <a
                            href="https://wa.me/8801810013848"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMenu}
                            className="block text-center bg-emerald-600 text-white font-medium px-4 py-3 rounded-lg mt-3 hover:bg-emerald-700 transition"
                        >
                            Get in Touch
                        </a>

                    </div>
                </div>
            )}
        </header>
    );
}