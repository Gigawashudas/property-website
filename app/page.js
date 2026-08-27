import { client } from '@/lib/sanity';
import { allPropertiesQuery } from '@/lib/queries';
import PropertyList from './PropertyList';

export default async function Home() {
  const properties = await client.fetch(allPropertiesQuery);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Available Properties</h1>
      <PropertyList properties={properties} />
    </main>
  );
}