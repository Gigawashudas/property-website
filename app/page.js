import { client } from '@/lib/sanity';
import { featuredPropertiesQuery } from '@/lib/queries';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const featured = await client.fetch(featuredPropertiesQuery);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600')",
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-slate-950/40" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 md:pt-32 lg:pt-36 pb-20 sm:pb-24 md:pb-28 text-center">

          <p className="text-emerald-400 text-sm sm:text-base font-semibold mb-3">
            PRIMEESTATE
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Find Your Dream Home
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto mt-4 sm:mt-5 mb-7 sm:mb-8 leading-relaxed">
            Browse verified listings for sale and rent across Dhaka.
          </p>

          <Link
            href="/listings"
            className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base px-5 sm:px-6 py-3 rounded-lg transition"
          >
            Browse All Listings
          </Link>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7 sm:mb-8">

          <div>
            <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-1">
              EXPLORE
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Featured Properties
            </h2>
          </div>

          <Link
            href="/listings"
            className="text-emerald-600 dark:text-emerald-400 font-medium text-sm sm:text-base hover:text-emerald-700 dark:hover:text-emerald-300 transition"
          >
            View all →
          </Link>
        </div>

        {/* Property Grid */}
        {featured.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">

            {featured.map((property) => (
              <Link
                key={property._id}
                href={`/property/${property.slug}`}
                className="
                                    group
                                    bg-white dark:bg-slate-900
                                    border border-slate-100 dark:border-slate-800
                                    rounded-xl
                                    overflow-hidden
                                    shadow-sm
                                    hover:shadow-lg
                                    dark:hover:shadow-slate-950/50
                                    transition-all duration-300
                                "
              >

                {/* Image */}
                {property.images?.[0] ? (
                  <div className="relative w-full h-48 sm:h-52 lg:h-56 overflow-hidden">

                    <Image
                      src={urlFor(property.images[0])
                        .width(700)
                        .height(450)
                        .url()}
                      alt={property.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Listing type */}
                    <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full">
                      {property.listingType}
                    </span>
                  </div>
                ) : (
                  <div className="w-full h-48 sm:h-52 lg:h-56 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                    <span className="text-slate-500 dark:text-slate-400 text-sm">
                      No image available
                    </span>
                  </div>
                )}

                {/* Property Info */}
                <div className="p-4 sm:p-5">

                  <h3 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-white line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                    {property.title}
                  </h3>

                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 line-clamp-1">
                    {property.location}
                  </p>

                  <p className="text-emerald-600 dark:text-emerald-400 font-bold text-base sm:text-lg mt-2">
                    {property.listingType === 'For Rent'
                      ? `৳${property.price.toLocaleString()}/mo`
                      : `৳${property.price.toLocaleString()}`}
                  </p>
                </div>

              </Link>
            ))}

          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-8 sm:p-12 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              No featured properties available right now.
            </p>

            <Link
              href="/listings"
              className="inline-block mt-4 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
            >
              Browse all listings →
            </Link>
          </div>
        )}

      </section>

      {/* Simple CTA */}
      <section className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Looking for something specific?
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Explore our complete collection of properties and find
            a home that fits your needs and budget.
          </p>

          <Link
            href="/listings"
            className="inline-flex items-center justify-center mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg transition"
          >
            Explore Listings
          </Link>

        </div>
      </section>

    </main>
  );
}