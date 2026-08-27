import { client } from '@/lib/sanity';
import { allPropertiesQuery } from '@/lib/queries';
import { urlFor } from '@/lib/sanity';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const properties = await client.fetch(allPropertiesQuery);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Available Properties</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Link
            key={property._id}
            href={`/property/${property.slug}`}
            className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
          >
            {property.images?.[0] && (
              <div className="relative w-full h-48">
                <Image
                  src={urlFor(property.images[0]).width(500).height(300).url()}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-4">
              <h2 className="font-semibold text-lg">{property.title}</h2>
              <p className="text-gray-500 text-sm">{property.location}</p>
              <p className="text-blue-600 font-bold mt-2">
                {property.listingType === 'For Rent'
                  ? `৳${property.price.toLocaleString()}/mo`
                  : `৳${property.price.toLocaleString()}`}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {property.bedrooms} bed • {property.bathrooms} bath • {property.area} sqft
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}