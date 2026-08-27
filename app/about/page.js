export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white overflow-x-hidden transition-colors duration-300">

            {/* Hero */}
            <section className="bg-slate-900 dark:bg-slate-950 py-14 sm:py-18 md:py-20 lg:py-24 border-b border-transparent dark:border-slate-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                    <p className="text-emerald-400 text-xs sm:text-sm md:text-base font-semibold tracking-wide mb-3">
                        ABOUT PRIMEESTATE
                    </p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                        Helping You Find the Right Property
                    </h1>

                    <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        We make buying, selling, and renting property simpler,
                        clearer, and more convenient.
                    </p>

                </div>
            </section>

            {/* About */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-18 lg:py-20">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">

                    {/* Text */}
                    <div>

                        <p className="text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm md:text-base font-semibold tracking-wide mb-3">
                            WHO WE ARE
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                            Your Trusted Real Estate Partner
                        </h2>

                        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7">
                            PrimeEstate is a modern real estate platform
                            focused on helping people discover properties that
                            match their needs, preferences, and budget.
                        </p>

                        <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7">
                            Whether you are searching for a new home, an
                            investment opportunity, commercial space, or a
                            property to rent, we aim to make the process simple
                            and straightforward.
                        </p>

                        <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7">
                            We believe finding a property should not be
                            complicated. That&apos;s why PrimeEstate focuses on
                            clear property information, easy search, and direct
                            communication.
                        </p>

                    </div>

                    {/* Highlight Card */}
                    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4 sm:p-6 md:p-7 lg:p-8 transition-colors">

                        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">

                            {/* Properties */}
                            <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-4 sm:p-5 md:p-6 text-center">
                                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-600 dark:text-emerald-400">
                                    100+
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                    Properties
                                </p>
                            </div>

                            {/* Clients */}
                            <div className="bg-slate-50 dark:bg-slate-800/70 rounded-xl p-4 sm:p-5 md:p-6 text-center">
                                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                                    50+
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                    Happy Clients
                                </p>
                            </div>

                            {/* Support */}
                            <div className="bg-slate-50 dark:bg-slate-800/70 rounded-xl p-4 sm:p-5 md:p-6 text-center">
                                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                                    24/7
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                    Support
                                </p>
                            </div>

                            {/* Commitment */}
                            <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-4 sm:p-5 md:p-6 text-center">
                                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-600 dark:text-emerald-400">
                                    100%
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                    Commitment
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            {/* Mission */}
            <section className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-18 lg:py-20">

                    <div className="max-w-3xl mx-auto text-center">

                        <p className="text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm md:text-base font-semibold tracking-wide mb-3">
                            OUR MISSION
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                            Making Real Estate Simple
                        </h2>

                        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 leading-7">
                            Our mission is to connect people with the right
                            properties while providing a transparent and
                            convenient real estate experience.
                        </p>

                    </div>

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-18 lg:py-20">

                <div className="text-center mb-8 sm:mb-10 md:mb-12">

                    <p className="text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm md:text-base font-semibold tracking-wide mb-3">
                        WHY PRIMEESTATE
                    </p>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                        Why Choose Us?
                    </h2>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-7">
                        We focus on providing a straightforward experience
                        from property discovery to getting in touch with the
                        right people.
                    </p>

                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">

                    {/* Card 1 */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 lg:p-7 shadow-sm hover:shadow-md dark:hover:shadow-slate-950/50 transition">

                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-xl sm:text-2xl">
                            🔎
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                            Easy Property Search
                        </h3>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7">
                            Search and filter properties based on location,
                            property type, listing type, and price.
                        </p>

                    </div>

                    {/* Card 2 */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 lg:p-7 shadow-sm hover:shadow-md dark:hover:shadow-slate-950/50 transition">

                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-xl sm:text-2xl">
                            🤝
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                            Direct Communication
                        </h3>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7">
                            Get in touch easily with our team when you find a
                            property you are interested in.
                        </p>

                    </div>

                    {/* Card 3 */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 lg:p-7 shadow-sm hover:shadow-md dark:hover:shadow-slate-950/50 transition sm:col-span-2 lg:col-span-1">

                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-xl sm:text-2xl">
                            🏠
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                            Properties for Every Need
                        </h3>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7">
                            From apartments and houses to land and commercial
                            spaces, discover properties for different needs.
                        </p>

                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="bg-emerald-600 dark:bg-emerald-700">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-18 lg:py-20 text-center">

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                        Ready to Find Your Next Property?
                    </h2>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-emerald-50 max-w-2xl mx-auto leading-7">
                        Explore our available properties or get in touch with
                        our team to discuss what you are looking for.
                    </p>

                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">

                        <a
                            href="/listings"
                            className="w-full sm:w-auto bg-white text-emerald-700 font-semibold px-6 py-3 sm:py-3.5 rounded-lg hover:bg-slate-100 transition text-sm sm:text-base"
                        >
                            Browse Listings
                        </a>

                        <a
                            href="/contact"
                            className="w-full sm:w-auto border border-white text-white font-semibold px-6 py-3 sm:py-3.5 rounded-lg hover:bg-emerald-800 transition text-sm sm:text-base"
                        >
                            Contact Us
                        </a>

                    </div>

                </div>
            </section>

        </main>
    );
}