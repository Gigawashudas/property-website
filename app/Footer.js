import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 mt-16 sm:mt-20 border-t border-slate-800">

            {/* Main Footer */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">

                        <Link
                            href="/"
                            className="inline-block text-xl sm:text-2xl font-bold text-white mb-3"
                        >
                            Prime<span className="text-emerald-500">Estate</span>
                        </Link>

                        <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md">
                            Helping you find the right place to call home,
                            whether you are looking to buy or rent across
                            Dhaka.
                        </p>

                    </div>

                    {/* Quick Links */}
                    <div>

                        <p className="text-white font-semibold text-base mb-4">
                            Quick Links
                        </p>

                        <ul className="space-y-2.5 text-sm sm:text-base">

                            <li>
                                <Link
                                    href="/listings"
                                    className="text-slate-400 hover:text-emerald-400 transition"
                                >
                                    Listings
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/about"
                                    className="text-slate-400 hover:text-emerald-400 transition"
                                >
                                    About
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/contact"
                                    className="text-slate-400 hover:text-emerald-400 transition"
                                >
                                    Contact
                                </Link>
                            </li>

                        </ul>

                    </div>

                    {/* Contact */}
                    <div>

                        <p className="text-white font-semibold text-base mb-4">
                            Get in Touch
                        </p>

                        <div className="space-y-2.5 text-sm sm:text-base">

                            <p className="text-slate-400">
                                Dhaka, Bangladesh
                            </p>

                            <a
                                href="tel:+8801810013848"
                                className="block text-slate-400 hover:text-emerald-400 transition"
                            >
                                +880 1810-013848
                            </a>

                            <a
                                href="mailto:hreevud@gmail.com"
                                className="block text-slate-400 hover:text-emerald-400 transition break-all"
                            >
                                hreevud@gmail.com
                            </a>

                            <a
                                href="https://wa.me/8801810013848"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-2 text-emerald-500 hover:text-emerald-400 font-medium transition"
                            >
                                Chat on WhatsApp →
                            </a>

                        </div>

                    </div>

                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-slate-800">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">

                    <p className="text-xs sm:text-sm text-slate-500 text-center">
                        © {new Date().getFullYear()} PrimeEstate. All rights reserved.
                    </p>

                </div>

            </div>

        </footer>
    );
}