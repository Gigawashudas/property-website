import { client } from '@/lib/sanity';
import { singlePropertyQuery } from '@/lib/queries';
import InquiryForm from '@/app/InquiryForm';
import PropertyGallery from '@/app/PropertyGallery';

export default async function PropertyPage({ params }) {
    const { slug } = await params;

    const property = await client.fetch(singlePropertyQuery, { slug });

    if (!property) {
        return (
            <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-6 sm:p-8 text-center">
                        <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                            Property not found
                        </h1>

                        <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400">
                            The property you are looking for may no longer be available.
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    const whatsappNumber = '8801712345678';

    const whatsappMessage = `Hi, I'm interested in "${property.title}" (${property.location}). Is it still available?`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
    )}`;

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">

                {/* Property Header */}
                <div className="mb-6 sm:mb-8">

                    <span className="inline-block bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-1 rounded-full mb-2 sm:mb-3">
                        {property.listingType}
                    </span>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                        {property.title}
                    </h1>

                    <p className="mt-1 text-sm sm:text-base text-slate-500 dark:text-slate-400">
                        {property.location}
                    </p>

                </div>

                {/* Main Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

                    {/* Left Content */}
                    <div className="lg:col-span-2 space-y-6 sm:space-y-8">

                        {/* Gallery */}
                        <div>
                            <PropertyGallery
                                images={property.images}
                                title={property.title}
                            />
                        </div>

                        {/* Details */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 sm:p-6 transition-colors">

                            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-5 sm:mb-6">
                                Property Details
                            </h2>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center mb-6 sm:mb-8">

                                <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-3 sm:p-4">
                                    <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                                        {property.bedrooms}
                                    </p>

                                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                        Bedrooms
                                    </p>
                                </div>

                                <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-3 sm:p-4">
                                    <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                                        {property.bathrooms}
                                    </p>

                                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                        Bathrooms
                                    </p>
                                </div>

                                <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-3 sm:p-4">
                                    <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                                        {property.area}
                                    </p>

                                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                        Sqft
                                    </p>
                                </div>

                            </div>

                            {/* Description */}
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-2 sm:mb-3">
                                    Description
                                </h3>

                                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {property.description}
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="lg:col-span-1">

                        <div className="lg:sticky lg:top-24 space-y-4 sm:space-y-6">

                            {/* Price Card */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm dark:shadow-none transition-colors">

                                <p className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1 break-words">
                                    {property.listingType === 'For Rent'
                                        ? `৳${Number(property.price).toLocaleString()}/mo`
                                        : `৳${Number(property.price).toLocaleString()}`}
                                </p>

                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                                    {property.propertyType}
                                </p>

                                {/* WhatsApp */}
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-3 sm:py-3.5 rounded-lg transition w-full"
                                >
                                    Chat on WhatsApp
                                </a>

                            </div>

                            {/* Inquiry Form */}
                            <InquiryForm propertyTitle={property.title} />

                        </div>

                    </div>

                </div>
            </div>
        </main>
    );
}