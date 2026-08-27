import { client } from '@/lib/sanity';
import { allPropertiesQuery } from '@/lib/queries';
import PropertyList from './PropertyList';

export default async function Home() {
  const properties = await client.fetch(allPropertiesQuery);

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
        <div className="relative max-w-6xl mx-auto px-4 pt-24 sm:pt-32 pb-20 sm:pb-24 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Find Your Dream Home
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Browse verified listings for sale and rent across Dhaka.
          </p>
        </div>
      </section>

      {/* Listings */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <PropertyList properties={properties} />
      </section>
    </main>
  );
}