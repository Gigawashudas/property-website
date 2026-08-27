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
    console.log('Price:', properties[0]?.price, typeof properties[0]?.price);

    const filtered = properties.filter((property) => {
        const searchLower = search.toLowerCase();

        const matchesSearch =
            search === '' ||
            property.title?.toLowerCase().includes(searchLower) ||
            property.location?.toLowerCase().includes(searchLower);

        const matchesListingType =
            listingType === 'All' ||
            property.listingType === listingType;

        const matchesPropertyType =
            propertyType === 'All' ||
            property.propertyType === propertyType;

        // Convert "50,000", "৳50,000", etc. into 50000
        const propertyPrice = Number(
            String(property.price ?? '')
                .replace(/[^\d.]/g, '')
        );

        const priceLimit = Number(
            String(maxPrice ?? '')
                .replace(/[^\d.]/g, '')
        );

        console.log({
            title: property.title,
            originalPrice: property.price,
            propertyPrice,
            maxPrice,
            priceLimit,
        });

        const matchesPrice =
            maxPrice === '' ||
            (Number.isFinite(propertyPrice) &&
                Number.isFinite(priceLimit) &&
                propertyPrice <= priceLimit);

        return (
            matchesSearch &&
            matchesListingType &&
            matchesPropertyType &&
            matchesPrice
        );
    });

    return (
        <div>
            <div className="relative z-10 -mt-16 sm:-mt-10 bg-white rounded-xl shadow-lg p-4 sm:p-6">
                <div className="flex flex-wrap gap-3">
                    <input
                        type="text"
                        placeholder="Search by title or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border border-gray-200 rounded-lg px-3 py-2 flex-1 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />

                    <select
                        value={listingType}
                        onChange={(e) => setListingType(e.target.value)}
                        className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="All">All Listings</option>
                        <option value="For Sale">For Sale</option>
                        <option value="For Rent">For Rent</option>
                    </select>

                    <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                        className="border border-gray-200 rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>
            </div>

            <div className="mt-10">
                <p className="text-sm text-slate-500 mb-4">{filtered.length} properties found</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((property) => (
                        <Link key={property._id} href={`/property/${property.slug}`} className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
                            {property.images && property.images[0] && (
                                <div className="relative w-full h-48 overflow-hidden">
                                    <Image
                                        src={urlFor(property.images[0]).width(500).height(300).url()}
                                        alt={property.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition duration-300"
                                    />
                                    <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                                        {property.listingType}
                                    </span>
                                </div>
                            )}
                            <div className="p-4">
                                <h2 className="font-semibold text-lg text-slate-900">{property.title}</h2>
                                <p className="text-slate-500 text-sm">{property.location}</p>
                                <p className="text-emerald-600 font-bold mt-2">
                                    {property.listingType === 'For Rent'
                                        ? `৳${Number(property.price).toLocaleString()}/mo`
                                        : `৳${Number(property.price).toLocaleString()}`}
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    {property.bedrooms} bed • {property.bathrooms} bath • {property.area} sqft
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}