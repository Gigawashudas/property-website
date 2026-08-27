'use client';

import { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

export default function PropertyGallery({ images, title }) {
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images || images.length === 0) return null;

    return (
        <>
            {/* Main image */}
            <div className="relative w-full h-96 mb-3 rounded-xl overflow-hidden">
                <Image
                    src={urlFor(images[activeIndex]).width(1000).height(600).url()}
                    alt={`${title} - photo ${activeIndex + 1}`}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3 mb-8">
                    {images.map((img, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`relative w-full h-24 rounded-lg overflow-hidden border-2 transition ${index === activeIndex ? 'border-emerald-600' : 'border-transparent'
                                }`}
                        >
                            <Image
                                src={urlFor(img).width(300).height(200).url()}
                                alt={`${title} - thumbnail ${index + 1}`}
                                fill
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </>
    );
}