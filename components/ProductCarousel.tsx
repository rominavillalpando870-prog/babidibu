'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductCarouselProps {
  images: string[];
  productName: string;
  productId: string;
}

export default function ProductCarousel({ images, productName, productId }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (images.length === 0) return null;

  return (
    <div className="group">
      <div className="relative bg-gradient-to-br from-[#faf9f7] to-[#f0e8e3] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300">
        {/* Main Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={images[currentIndex]}
            alt={`${productName} - Foto ${currentIndex + 1}`}
            fill
            className="object-cover group-hover:scale-105 transition duration-500"
            priority={currentIndex === 0}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#dcaeb0]/20 via-transparent to-transparent" />
        </div>

        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-[#dcaeb0] text-[#2a2724] hover:text-white p-3 rounded-full transition duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
              aria-label="Foto anterior"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-[#dcaeb0] text-[#2a2724] hover:text-white p-3 rounded-full transition duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
              aria-label="Siguiente foto"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Product Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2a2724]/90 to-transparent p-6">
          <h3 className="text-2xl font-black text-white">{productName}</h3>
        </div>

        {/* Counter */}
        {images.length > 1 && (
          <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-[#2a2724] shadow-lg">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Navigation */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 mt-4">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition duration-300 ${
                currentIndex === index
                  ? 'border-[#dcaeb0] shadow-lg'
                  : 'border-[#ede8e5] hover:border-[#dcaeb0]'
              }`}
            >
              <Image
                src={image}
                alt={`Miniatura ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 25vw, 20vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
