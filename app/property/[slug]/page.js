import { client, urlFor } from '@/lib/sanity';
import { singlePropertyQuery } from '@/lib/queries';
import Image from 'next/image';
import InquiryForm from '@/app/InquiryForm';
import PropertyGallery from '@/app/PropertyGallery';

export default async function PropertyPage({ params }) {
    const { slug } = await params;
    const property = await client.fetch(singlePropertyQuery, { slug });

    if (!property) {
        return <div className="max-w-4xl mx-auto px-4 py-10">Property not found.</div>;
    }

    const whatsappNumber = '8801712345678';
    const whatsappMessage = `Hi, I'm interested in "${property.title}" (${property.location}). Is it still available?`;
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <div className="mb-6">
                <span className="inline-block bg-emerald-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                    {property.listingType}
                </span>
                <h1 className="text-3xl font-bold text-slate-900">{property.title}</h1>
                <p className="text-slate-500">{property.location}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <PropertyGallery images={property.images} title={property.title} />

                    <div className="bg-white border border-gray-100 rounded-xl p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Details</h2>
                        <div className="grid grid-cols-3 gap-4 text-center mb-6">
                            <div>
                                <p className="text-2xl font-bold text-slate-900">{property.bedrooms}</p>
                                <p className="text-sm text-slate-500">Bedrooms</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900">{property.bathrooms}</p>
                                <p className="text-sm text-slate-500">Bathrooms</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900">{property.area}</p>
                                <p className="text-sm text-slate-500">Sqft</p>
                            </div>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{property.description}</p>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="lg:sticky lg:top-24 space-y-4">
                        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                            <p className="text-3xl font-bold text-emerald-600 mb-1">
                                {property.listingType === 'For Rent'
                                    ? `৳${property.price.toLocaleString()}/mo`
                                    : `৳${property.price.toLocaleString()}`}
                            </p>
                            <p className="text-sm text-slate-500 mb-4">{property.propertyType}</p>

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-3 rounded-lg transition w-full mb-3"
                            >
                                Chat on WhatsApp
                            </a>
                        </div>

                        <InquiryForm propertyTitle={property.title} />
                    </div>
                </div>
            </div>
        </main>
    );
}