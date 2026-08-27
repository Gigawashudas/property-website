import { client, urlFor } from '@/lib/sanity';
import { singlePropertyQuery } from '@/lib/queries';
import Image from 'next/image';
import InquiryForm from '@/app/InquiryForm';

export default async function PropertyPage({ params }) {
    const { slug } = await params;
    const property = await client.fetch(singlePropertyQuery, { slug });

    const whatsappNumber = '8801810013848';
    const whatsappMessage = `Hi, I'm interested in "${property.title}" (${property.location}). Is it still available?`;
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    if (!property) {
        return <div className="max-w-4xl mx-auto px-4 py-10">Property not found.</div>;
    }

    return (
        <main className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
            <p className="text-gray-500 mb-4">{property.location}</p>

            {property.images && property.images.length > 0 && (
                <>
                    {/* Big hero image */}
                    <div className="relative w-full h-96 mb-3 rounded-lg overflow-hidden">
                        <Image
                            src={urlFor(property.images[0]).width(1000).height(600).url()}
                            alt={property.title}
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Smaller thumbnails for the rest */}
                    {property.images.length > 1 && (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-6">
                            {property.images.slice(1).map((img, index) => (
                                <div key={index} className="relative w-full h-24 rounded-lg overflow-hidden">
                                    <Image
                                        src={urlFor(img).width(300).height(200).url()}
                                        alt={`${property.title} - photo ${index + 2}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </>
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

            <a href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition mb-6"
            >
                Chat on WhatsApp
            </a>


            <p className="text-gray-700 leading-relaxed">{property.description}</p>

            <InquiryForm propertyTitle={property.title} />
        </main >
    );
}