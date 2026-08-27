'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

export default function PropertyList({ properties }) {
    const [search, setSearch] = useState('');
    const [listingType, setListingType] = useState('All');
    const [propertyType, setPropertyType] = useState('All');
    const [maxPrice, setMaxPrice] = useState('');

    const filtered = properties.filter((property) => {
        const matchesSearch =
            property.title.toLowerCase().includes(search.toLowerCase()) ||
            property.location.toLowerCase().includes(search.toLowerCase());

        const matchesListingType =
            listingType === 'All' || property.listingType === listingType;

        const matchesPropertyType =
            propertyType === 'All' || property.propertyType === propertyType;

        const matchesPrice =
            maxPrice === '' || property.price <= Number(maxPrice);

        return matchesSearch && matchesListingType && matchesPropertyType && matchesPrice;
    });

    return (
        <div>
            {/* Filter bar */}
            <div className="flex flex-wrap gap-3 mb-8">
                <input
                    type="text"
                    placeholder="Search by title or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded px-3 py-2 flex-1 min-w-[200px]"
                />

                <select
                    value={listingType}
                    onChange={(e) => setListingType(e.target.value)}
                    className="border rounded px-3 py-2"
                >
                    <option value="All">All Listings</option>
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                </select>

                <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="border rounded px-3 py-2"
                >
                    <option value="All">All Types</option>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Land">Land</option>
                    <option value="Commercial">Commercial</option>
                </select>

                <input
                    type="number"
                    placeholder="Max price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="border rounded px-3 py-2 w-32"
                />
            </div>

            {/* Results count */}
            <p className="text-sm text-gray-500 mb-4">{filtered.length} properties found</p>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((property) => (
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
        </div>
    );
}