export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50">

            {/* Hero */}
            <section className="bg-slate-900 py-14 sm:py-20 lg:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-emerald-400 text-sm sm:text-base font-semibold mb-3">
                        ABOUT PRIMEESTATE
                    </p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                        Helping You Find the Right Property
                    </h1>

                    <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        We make buying, selling, and renting property simpler,
                        clearer, and more convenient.
                    </p>
                </div>
            </section>

            {/* About */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">

                    {/* Text */}
                    <div>
                        <p className="text-emerald-600 text-sm sm:text-base font-semibold mb-3">
                            WHO WE ARE
                        </p>

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                            Your Trusted Real Estate Partner
                        </h2>

                        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                            PrimeEstate is a modern real estate platform
                            focused on helping people discover properties that
                            match their needs, preferences, and budget.
                        </p>

                        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                            Whether you are searching for a new home, an
                            investment opportunity, commercial space, or a
                            property to rent, we aim to make the process simple
                            and straightforward.
                        </p>

                        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                            We believe finding a property should not be
                            complicated. That&apos;s why PrimeEstate focuses on
                            clear property information, easy search, and direct
                            communication.
                        </p>
                    </div>

                    {/* Highlight Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 lg:p-8">
                        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6">

                            <div className="bg-emerald-50 rounded-xl p-4 sm:p-6 text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-emerald-600">
                                    100+
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
                                    Properties
                                </p>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4 sm:p-6 text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                                    50+
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
                                    Happy Clients
                                </p>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4 sm:p-6 text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                                    24/7
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
                                    Support
                                </p>
                            </div>

                            <div className="bg-emerald-50 rounded-xl p-4 sm:p-6 text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-emerald-600">
                                    100%
                                </p>

                                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
                                    Commitment
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="bg-white border-y border-slate-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                    <div className="max-w-3xl mx-auto text-center">

                        <p className="text-emerald-600 text-sm sm:text-base font-semibold mb-3">
                            OUR MISSION
                        </p>

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                            Making Real Estate Simple
                        </h2>

                        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                            Our mission is to connect people with the right
                            properties while providing a transparent and
                            convenient real estate experience.
                        </p>

                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">

                <div className="text-center mb-8 sm:mb-10 lg:mb-12">
                    <p className="text-emerald-600 text-sm sm:text-base font-semibold mb-3">
                        WHY PRIMEESTATE
                    </p>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
                        Why Choose Us?
                    </h2>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        We focus on providing a straightforward experience
                        from property discovery to getting in touch with the
                        right people.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">

                    {/* Card 1 */}
                    <div className="bg-white rounded-xl border border-slate-100 p-5 sm:p-6 lg:p-7 shadow-sm">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 flex items-center justify-center text-xl sm:text-2xl">
                            🔎
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold text-slate-900">
                            Easy Property Search
                        </h3>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                            Search and filter properties based on location,
                            property type, listing type, and price.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-xl border border-slate-100 p-5 sm:p-6 lg:p-7 shadow-sm">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 flex items-center justify-center text-xl sm:text-2xl">
                            🤝
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold text-slate-900">
                            Direct Communication
                        </h3>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                            Get in touch easily with our team when you find a
                            property you are interested in.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-xl border border-slate-100 p-5 sm:p-6 lg:p-7 shadow-sm sm:col-span-2 md:col-span-1">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 flex items-center justify-center text-xl sm:text-2xl">
                            🏠
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold text-slate-900">
                            Properties for Every Need
                        </h3>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                            From apartments and houses to land and commercial
                            spaces, discover properties for different needs.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="bg-emerald-600">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                        Ready to Find Your Next Property?
                    </h2>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Explore our available properties or get in touch with
                        our team to discuss what you are looking for.
                    </p>

                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3">

                        <a
                            href="/listings"
                            className="w-full sm:w-auto bg-white text-emerald-700 font-semibold px-6 py-3 rounded-lg hover:bg-slate-100 transition text-sm sm:text-base"
                        >
                            Browse Listings
                        </a>

                        <a
                            href="/contact"
                            className="w-full sm:w-auto border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition text-sm sm:text-base"
                        >
                            Contact Us
                        </a>

                    </div>
                </div>
            </section>

        </main>
    );
}