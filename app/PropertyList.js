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
                    new Date(a._createdAt || 0) -
                    new Date(b._createdAt || 0)
                );

            case 'newest':
            default:
                return (
                    new Date(b._createdAt || 0) -
                    new Date(a._createdAt || 0)
                );
        }
    });

    return (
        <div className="w-full">

            {/* Filters */}
            <div
                className="
                    relative z-10
                    -mt-6 sm:-mt-10
                    bg-white dark:bg-slate-900
                    border border-slate-100 dark:border-slate-800
                    rounded-xl
                    shadow-lg dark:shadow-slate-950/30
                    p-4 sm:p-5 md:p-6
                    transition-colors duration-300
                "
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">

                    {/* Search */}
                    <div className="sm:col-span-2 lg:col-span-2">
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                            Search
                        </label>

                        <input
                            type="text"
                            placeholder="Search by title or location..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="
                                w-full
                                border border-slate-200 dark:border-slate-700
                                bg-white dark:bg-slate-800
                                text-slate-900 dark:text-white
                                placeholder:text-slate-400 dark:placeholder:text-slate-500
                                rounded-lg
                                px-3 py-2.5
                                text-sm
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                                focus:border-transparent
                                transition
                            "
                        />
                    </div>

                    {/* Listing Type */}
                    <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                            Listing
                        </label>

                        <select
                            value={listingType}
                            onChange={(e) =>
                                setListingType(e.target.value)
                            }
                            className="
                                w-full
                                border border-slate-200 dark:border-slate-700
                                bg-white dark:bg-slate-800
                                text-slate-900 dark:text-white
                                rounded-lg
                                px-3 py-2.5
                                text-sm
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                                focus:border-transparent
                                transition
                            "
                        >
                            <option value="All">All Listings</option>
                            <option value="For Sale">For Sale</option>
                            <option value="For Rent">For Rent</option>
                        </select>
                    </div>

                    {/* Property Type */}
                    <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                            Property Type
                        </label>

                        <select
                            value={propertyType}
                            onChange={(e) =>
                                setPropertyType(e.target.value)
                            }
                            className="
                                w-full
                                border border-slate-200 dark:border-slate-700
                                bg-white dark:bg-slate-800
                                text-slate-900 dark:text-white
                                rounded-lg
                                px-3 py-2.5
                                text-sm
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                                focus:border-transparent
                                transition
                            "
                        >
                            <option value="All">All Types</option>
                            <option value="Apartment">Apartment</option>
                            <option value="House">House</option>
                            <option value="Villa">Villa</option>
                            <option value="Land">Land</option>
                            <option value="Commercial">
                                Commercial
                            </option>
                        </select>
                    </div>

                    {/* Max Price */}
                    <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                            Max Price
                        </label>

                        <input
                            type="number"
                            min="0"
                            placeholder="Max price"
                            value={maxPrice}
                            onChange={(e) =>
                                setMaxPrice(e.target.value)
                            }
                            className="
                                w-full
                                border border-slate-200 dark:border-slate-700
                                bg-white dark:bg-slate-800
                                text-slate-900 dark:text-white
                                placeholder:text-slate-400 dark:placeholder:text-slate-500
                                rounded-lg
                                px-3 py-2.5
                                text-sm
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                                focus:border-transparent
                                transition
                            "
                        />
                    </div>

                    {/* Sort */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                            Sort By
                        </label>

                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(e.target.value)
                            }
                            className="
                                w-full
                                border border-slate-200 dark:border-slate-700
                                bg-white dark:bg-slate-800
                                text-slate-900 dark:text-white
                                rounded-lg
                                px-3 py-2.5
                                text-sm
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                                focus:border-transparent
                                transition
                            "
                        >
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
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
            </div>

            {/* Results */}
            <div className="mt-8 sm:mt-10">

                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        {sortedProperties.length}{' '}
                        {sortedProperties.length === 1
                            ? 'property'
                            : 'properties'}{' '}
                        found
                    </p>
                </div>

                {/* Empty state */}
                {sortedProperties.length === 0 ? (
                    <div
                        className="
                            bg-white dark:bg-slate-900
                            border border-slate-100 dark:border-slate-800
                            rounded-xl
                            p-8 sm:p-10
                            text-center
                        "
                    >
                        <div className="text-4xl mb-4">
                            🏠
                        </div>

                        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                            No properties found
                        </h2>

                        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
                            Try changing your search or filters.
                        </p>
                    </div>
                ) : (

                    /* Property Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">

                        {sortedProperties.map((property) => (
                            <Link
                                key={property._id}
                                href={`/property/${property.slug}`}
                                className="
                                    group
                                    bg-white dark:bg-slate-900
                                    border border-slate-100 dark:border-slate-800
                                    rounded-xl
                                    overflow-hidden
                                    shadow-sm
                                    hover:shadow-lg
                                    dark:hover:shadow-slate-950/40
                                    transition-all duration-300
                                "
                            >

                                {/* Image */}
                                {property.images?.[0] ? (
                                    <div className="relative w-full h-48 sm:h-52 lg:h-56 overflow-hidden bg-slate-200 dark:bg-slate-800">

                                        <Image
                                            src={urlFor(
                                                property.images[0]
                                            )
                                                .width(700)
                                                .height(450)
                                                .url()}
                                            alt={property.title}
                                            fill
                                            sizes="
                                                (max-width: 640px) 100vw,
                                                (max-width: 1024px) 50vw,
                                                33vw
                                            "
                                            className="
                                                object-cover
                                                group-hover:scale-105
                                                transition-transform
                                                duration-500
                                            "
                                        />

                                        {/* Gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                                        {/* Listing Type */}
                                        <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                                            {property.listingType}
                                        </span>
                                    </div>
                                ) : (
                                    <div className="w-full h-48 sm:h-52 lg:h-56 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">
                                            No image available
                                        </span>
                                    </div>
                                )}

                                {/* Property Info */}
                                <div className="p-4 sm:p-5">

                                    <h2 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-white line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                                        {property.title}
                                    </h2>

                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 line-clamp-1">
                                        {property.location}
                                    </p>

                                    <p className="text-emerald-600 dark:text-emerald-400 font-bold text-base sm:text-lg mt-2">
                                        {property.listingType === 'For Rent'
                                            ? `৳${Number(
                                                property.price
                                            ).toLocaleString()}/mo`
                                            : `৳${Number(
                                                property.price
                                            ).toLocaleString()}`}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500 dark:text-slate-400 mt-2">
                                        <span>
                                            {property.bedrooms} bed
                                        </span>

                                        <span>•</span>

                                        <span>
                                            {property.bathrooms} bath
                                        </span>

                                        <span>•</span>

                                        <span>
                                            {property.area} sqft
                                        </span>
                                    </div>
                                </div>

                            </Link>
                        ))}

                    </div>
                )}
            </div>
        </div>
    );
}