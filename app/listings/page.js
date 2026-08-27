import { client } from '@/lib/sanity';
import { allPropertiesQuery } from '@/lib/queries';
import PropertyList from '@/app/PropertyList';

export default async function ListingsPage() {
    const properties = await client.fetch(allPropertiesQuery);

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">All Listings</h1>
            <p className="text-slate-500 mb-10">Browse all available properties for sale and rent.</p>

            <PropertyList properties={properties} />
        </main>
    );
}