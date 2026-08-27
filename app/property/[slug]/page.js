import { client, urlFor } from '@/lib/sanity';
import { singlePropertyQuery } from '@/lib/queries';
import Image from 'next/image';

export default async function PropertyPage({ params }) {
    const { slug } = await params;
    const property = await client.fetch(singlePropertyQuery, { slug });

    if (!property) {
        return <div className="max-w-4xl mx-auto px-4 py-10">Property not found.</div>;
    }

    return (
        <main className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
            <p className="text-gray-500 mb-4">{property.location}</p>

            {property.images?.[0] && (
                <div className="relative w-full h-96 mb-6 rounded-lg overflow-hidden">
                    <Image
                        src={urlFor(property.images[0]).width(1000).height(600).url()}
                        alt={property.title}
                        fill
                        className="object-cover"
                    />
                </div>
            )}

            <div className="flex gap-6 mb-6">
                <div>
                    <p className="text-2xl font-bold text-blue-600">
                        {property.listingType === 'For Rent'
                            ? `৳${property.price.toLocaleString()}/mo`
                            : `৳${property.price.toLocaleString()}`}
                    </p>
                </div>
                <div className="text-gray-600">
                    {property.bedrooms} bed • {property.bathrooms} bath • {property.area} sqft
                </div>
            </div>

            <p className="text-gray-700 leading-relaxed">{property.description}</p>
        </main>
    );
}