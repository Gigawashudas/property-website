'use client';

import { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

export default function PropertyGallery({ images, title }) {
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images || images.length === 0) {
        return (
            <div className="w-full h-64 sm:h-80 md:h-96 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    No images available
                </p>
            </div>
        );
    }

    return (
        <div className="w-full">

            {/* Main Image */}
            <div className="relative w-full h-56 sm:h-72 md:h-80 lg:h-96 mb-3 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image
                    src={urlFor(images[activeIndex])
                        .width(1200)
                        .height(800)
                        .url()}
                    alt={`${title} - photo ${activeIndex + 1}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 800px"
                    className="object-cover"
                />

                {/* Image counter */}
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs sm:text-sm px-3 py-1.5 rounded-full backdrop-blur-sm">
                    {activeIndex + 1} / {images.length}
                </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="mb-6 sm:mb-8">

                    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2 sm:gap-3">
                        {images.map((img, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`View photo ${index + 1}`}
                                aria-current={
                                    index === activeIndex ? 'true' : undefined
                                }
                                className={`
                                    relative
                                    w-full
                                    h-16
                                    sm:h-20
                                    md:h-24
                                    rounded-lg
                                    overflow-hidden
                                    border-2
                                    transition-all
                                    duration-200
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-emerald-500
                                    ${index === activeIndex
                                        ? 'border-emerald-600 dark:border-emerald-400 ring-2 ring-emerald-500/20'
                                        : 'border-transparent hover:border-slate-300 dark:hover:border-slate-600'
                                    }
                                `}
                            >
                                <Image
                                    src={urlFor(img)
                                        .width(400)
                                        .height(250)
                                        .url()}
                                    alt={`${title} - thumbnail ${index + 1}`}
                                    fill
                                    sizes="(max-width: 640px) 25vw, (max-width: 768px) 20vw, 16vw"
                                    className={`
                                        object-cover
                                        transition duration-300
                                        ${index === activeIndex
                                            ? 'scale-105'
                                            : 'hover:scale-105'
                                        }
                                    `}
                                />

                                {/* Active overlay */}
                                {index === activeIndex && (
                                    <div className="absolute inset-0 bg-emerald-600/10" />
                                )}
                            </button>
                        ))}
                    </div>

                </div>
            )}
        </div>
    );
}