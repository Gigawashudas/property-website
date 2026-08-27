'use client';

import Link from 'next/link';

export default function Navbar() {
    function handleListingsClick(e) {
        e.preventDefault();

        // Full page reload + reset all PropertyList states
        window.location.href = '/listings';
    }

    return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
            <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tight text-slate-900"
                >
                    Prime<span className="text-emerald-600">Estate</span>
                </Link>

                <div className="hidden sm:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <a
                        href="/listings"
                        onClick={handleListingsClick}
                        className="hover:text-slate-900 transition"
                    >
                        Listings
                    </a>

                    <Link
                        href="/about"
                        className="hover:text-slate-900 transition"
                    >
                        About
                    </Link>

                    <Link
                        href="/contact"
                        className="hover:text-slate-900 transition"
                    >
                        Contact
                    </Link>
                </div>

                <a
                    href="https://wa.me/8801712345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-block bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
                >
                    Get in Touch
                </a>
            </nav>
        </header>
    );
}