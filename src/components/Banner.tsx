'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type BannerItem = {
  url: string;
  imageSrc: string;
  imageAlt?: string;
};

export function Banner({ data }: { data: BannerItem[] }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [data.length, isClient]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % data.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + data.length) % data.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  if (!data || data.length === 0) return null;

  // Show static first slide during SSR, then enable slider on client
  if (!isClient) {
    return (
      <div className="relative w-full h-64 md:h-96 overflow-hidden rounded-lg shadow-lg">
        <div className="w-full h-full">
          <Link href={data[0].url} className="relative block w-full h-full">
            <Image
              src={data[0].imageSrc}
              alt={data[0].imageAlt || "Banner image"}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-20" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-64 md:h-96 overflow-hidden rounded-lg shadow-lg">
      {/* Slide wrapper */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {data.map((item, index) => (
          <div key={index} className="min-w-full h-full">
            {/* 👇 relative must be here (direct parent of <Image fill />) */}
            <Link href={item.url} className="relative block w-full h-full">
              <Image
                src={item.imageSrc}
                alt={item.imageAlt || 'Banner image'}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                priority={index === 0}
              />
              <div className="absolute inset-0bg-opacity-20 hover:bg-opacity-10 transition-opacity duration-300" />
            </Link>
          </div>
        ))}
      </div>

      {/* Arrows */}
      {data.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-md transition-all duration-200 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-md transition-all duration-200 z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        </>
      )}

      {/* Dots */}
      {data.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {data.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? 'bg-white scale-125'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
