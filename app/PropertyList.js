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
    const [sortBy, setSortBy] = useState('newest');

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

        const propertyPrice = Number(
            String(property.price ?? '').replace(/[^\d.]/g, '')
        );

        const priceLimit =
            maxPrice === ''
                ? null
                : Number(
                    String(maxPrice).replace(/[^\d.]/g, '')
                );

        const matchesPrice =
            priceLimit === null ||
            (Number.isFinite(propertyPrice) &&
                propertyPrice <= priceLimit);

        return (
            matchesSearch &&
            matchesListingType &&
            matchesPropertyType &&
            matchesPrice
        );
    });

    const sortedProperties = [...filtered].sort((a, b) => {
        const priceA = Number(
            String(a.price ?? '').replace(/[^\d.]/g, '')
        );

        const priceB = Number(
            String(b.price ?? '').replace(/[^\d.]/g, '')
        );

        switch (sortBy) {
            case 'price-low':
                return priceA - priceB;

            case 'price-high':
                return priceB - priceA;

            case 'title':
                return (a.title || '').localeCompare(
                    b.title || ''
                );

            case 'oldest':
                return (
                    new Date(a._createdAt) -
                    new Date(b._createdAt)
                );

            case 'newest':
            default:
                return (
                    new Date(b._createdAt) -
                    new Date(a._createdAt)
                );
        }
    });

    return (
        <div>
            {/* Filters */}
            <div className="relative z-10 -mt-16 sm:-mt-10 bg-white rounded-xl shadow-lg p-4 sm:p-6">
                <div className="flex flex-wrap gap-3">

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search by title or location..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="border border-gray-200 rounded-lg px-3 py-2 flex-1 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />

                    {/* Listing Type */}
                    <select
                        value={listingType}
                        onChange={(e) =>
                            setListingType(e.target.value)
                        }
                        className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="All">
                            All Listings
                        </option>

                        <option value="For Sale">
                            For Sale
                        </option>

                        <option value="For Rent">
                            For Rent
                        </option>
                    </select>

                    {/* Property Type */}
                    <select
                        value={propertyType}
                        onChange={(e) =>
                            setPropertyType(e.target.value)
                        }
                        className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="All">
                            All Types
                        </option>

                        <option value="Apartment">
                            Apartment
                        </option>

                        <option value="House">
                            House
                        </option>

                        <option value="Villa">
                            Villa
                        </option>

                        <option value="Land">
                            Land
                        </option>

                        <option value="Commercial">
                            Commercial
                        </option>
                    </select>

                    {/* Max Price */}
                    <input
                        type="number"
                        placeholder="Max price"
                        value={maxPrice}
                        onChange={(e) =>
                            setMaxPrice(e.target.value)
                        }
                        className="border border-gray-200 rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />

                    {/* Sort */}
                    <select
                        value={sortBy}
                        onChange={(e) =>
                            setSortBy(e.target.value)
                        }
                        className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="newest">
                            Newest
                        </option>

                        <option value="oldest">
                            Oldest
                        </option>

                        <option value="price-low">
                            Price: Low to High
                        </option>

                        <option value="price-high">
                            Price: High to Low
                        </option>

                        <option value="title">
                            Title: A-Z
                        </option>
                    </select>
                </div>
            </div>

            {/* Results */}
            <div className="mt-10">
                <p className="text-sm text-slate-500 mb-4">
                    {sortedProperties.length} properties found
                </p>

                {sortedProperties.length === 0 ? (
                    <div className="bg-white border border-gray-100 rounded-xl p-10 text-center">
                        <h2 className="text-xl font-semibold text-slate-900">
                            No properties found
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Try changing your search or filters.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sortedProperties.map((property) => (
                            <Link
                                key={property._id}
                                href={`/property/${property.slug}`}
                                className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
                            >
                                {property.images &&
                                    property.images[0] && (
                                        <div className="relative w-full h-48 overflow-hidden">
                                            <Image
                                                src={urlFor(
                                                    property.images[0]
                                                )
                                                    .width(500)
                                                    .height(300)
                                                    .url()}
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
                                    <h2 className="font-semibold text-lg text-slate-900">
                                        {property.title}
                                    </h2>

                                    <p className="text-slate-500 text-sm">
                                        {property.location}
                                    </p>

                                    <p className="text-emerald-600 font-bold mt-2">
                                        {property.listingType ===
                                            'For Rent'
                                            ? `৳${Number(
                                                property.price
                                            ).toLocaleString()}/mo`
                                            : `৳${Number(
                                                property.price
                                            ).toLocaleString()}`}
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        {property.bedrooms} bed •{' '}
                                        {property.bathrooms} bath •{' '}
                                        {property.area} sqft
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}