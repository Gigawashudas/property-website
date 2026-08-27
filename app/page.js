import { client } from '@/lib/sanity';
import { featuredPropertiesQuery } from '@/lib/queries';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const featured = await client.fetch(featuredPropertiesQuery);

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-slate-900 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600')",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 pt-24 sm:pt-32 pb-24 sm:pb-28 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Find Your Dream Home
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto mb-8">
            Browse verified listings for sale and rent across Dhaka.
          </p>
          <Link
            href="/listings"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-lg transition"
          >
            Browse All Listings
          </Link>
        </div>
      </section>

      {/* Featured properties */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Featured Properties</h2>
          <Link href="/listings" className="text-emerald-600 font-medium hover:text-emerald-700 transition">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property) => (
            <Link
              key={property._id}
              href={`/property/${property.slug}`}
              className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              {property.images?.[0] && (
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src={urlFor(property.images[0]).width(500).height(300).url()}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {property.listingType}
                  </span>
                </div>
              )}
              <div className="p-4">
                <h3 className="font-semibold text-lg text-slate-900">{property.title}</h3>
                <p className="text-slate-500 text-sm">{property.location}</p>
                <p className="text-emerald-600 font-bold mt-2">
                  {property.listingType === 'For Rent'
                    ? `৳${property.price.toLocaleString()}/mo`
                    : `৳${property.price.toLocaleString()}`}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}