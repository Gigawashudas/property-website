import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 mt-20">
            <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                    <p className="text-xl font-bold text-white mb-2">
                        Prime<span className="text-emerald-500">Estate</span>
                    </p>
                    <p className="text-sm text-slate-400">
                        Helping you find the right place to call home for sale or for rent, across Dhaka.
                    </p>
                </div>

                <div>
                    <p className="text-white font-semibold mb-3">Quick Links</p>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link href="/" className="hover:text-white transition">
                                Listings
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <p className="text-white font-semibold mb-3">Get in Touch</p>
                    <p className="text-sm text-slate-400 mb-1">Dhaka, Bangladesh</p>
                    <a href="https://wa.me/8801810013848" target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-500 hover:text-emerald-400 transition">
                        WhatsApp: +880 1810-013848
                    </a>
                </div>
            </div>

            <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
                {new Date().getFullYear()} PrimeEstate. All rights reserved.
            </div>
        </footer>
    );
}