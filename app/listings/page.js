import { client } from '@/lib/sanity';
import { allPropertiesQuery } from '@/lib/queries';
import PropertyList from '@/app/PropertyList';

export default async function ListingsPage() {
    const properties = await client.fetch(allPropertiesQuery);

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">

                {/* Header */}
                <div className="mb-8 sm:mb-10">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                        All Listings
                    </h1>

                    <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400">
                        Browse all available properties for sale and rent.
                    </p>
                </div>

                {/* Property List */}
                <PropertyList properties={properties} />

            </div>
        </main>
    );
}