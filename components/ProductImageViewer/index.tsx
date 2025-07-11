'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import the modules you need:
import { Navigation, Pagination, Scrollbar, A11y, Zoom } from 'swiper/modules';
import SwiperCore from 'swiper';

// Import Swiper styles:
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';

import Image from 'next/image';
import { Skeleton } from '@heroui/react';

// Define the product interface:
interface Product {
  productImages: {
    id: string;
    formats: {
      small?: {
        url: string;
      };
      medium?: {
        url: string;
      };
      thumbnail?: {
        url: string;
      };
    };
    url: string; // Original image URL
  }[];
  productName: string;
}

// Define the props interface for your component:
interface ProductImageViewerProps {
  // Example shape: product = [{ productImages: [...], productName: ... }]
  product: Product[];
}

export default function ProductImageViewer({
  product,
}: ProductImageViewerProps) {
  // Store the Swiper instance in state to use it outside <Swiper> (e.g., in Prev/Next buttons):
  const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);
  const [loadingStates, setLoadingStates] = useState<{
    [key: string]: boolean;
  }>({});

  // Optional: Destructure the product array for simpler usage:
  const currentProduct = product?.[0];
  const images = currentProduct?.productImages || [];

  const handleImageLoad = (imageId: string) => {
    setLoadingStates((prev) => ({ ...prev, [imageId]: false }));
  };

  const handleImageError = (imageId: string) => {
    setLoadingStates((prev) => ({ ...prev, [imageId]: false }));
  };

  const [magnifier, setMagnifier] = useState<{
    show: boolean;
    x: number;
    y: number;
    imageSrc: string;
    mouseX: number;
    mouseY: number;
  }>({ show: false, x: 0, y: 0, imageSrc: '', mouseX: 0, mouseY: 0 });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    imageSrc: string,
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setMagnifier({
      show: true,
      x,
      y,
      imageSrc,
      mouseX: e.clientX,
      mouseY: e.clientY,
    });
  };

  const handleMouseLeave = () => {
    setMagnifier({
      show: false,
      x: 0,
      y: 0,
      imageSrc: '',
      mouseX: 0,
      mouseY: 0,
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full">
      {/* Thumbnail Images */}
      <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-hidden">
        {images.map(({ id, formats, url }) => (
          <div key={id} className="flex-shrink-0 relative">
            {loadingStates[id] !== false && (
              <Skeleton className="w-20 h-20 rounded" />
            )}
            <Image
              src={formats.medium?.url || formats.small?.url || url}
              alt={currentProduct?.productName || 'Product Image'}
              width={80}
              height={80}
              quality={95}
              className={`w-20 h-20 rounded cursor-pointer border-2 border-transparent hover:border-green-500 ${
                loadingStates[id] !== false ? 'opacity-0' : 'opacity-100'
              }`}
              style={{
                objectFit: 'cover',
                minWidth: '80px',
                minHeight: '80px',
              }}
              onLoad={() => handleImageLoad(id)}
              onError={() => handleImageError(id)}
              priority
            />
          </div>
        ))}
      </div>

      {/* Main Image Carousel */}
      <div className="flex-1 min-w-0 relative">
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Zoom]}
          spaceBetween={20}
          slidesPerView={1}
          zoom
          className="w-full"
          onSwiper={(swiper) => setSwiperInstance(swiper)}
          onSlideChange={(swiper) => setSwiperInstance(swiper)}
        >
          {images.map(({ id, url }) => (
            <SwiperSlide key={id}>
              <div
                className="relative w-full cursor-crosshair"
                style={{ paddingBottom: '100%' }}
                onMouseMove={(e) => handleMouseMove(e, url)}
                onMouseLeave={handleMouseLeave}
              >
                {loadingStates[id] !== false && (
                  <Skeleton className="absolute inset-0 rounded" />
                )}
                <Image
                  src={url} // Use original URL for highest quality
                  alt={currentProduct?.productName || 'Product Image'}
                  fill
                  quality={100}
                  className={`rounded transition-opacity duration-300 ${
                    loadingStates[id] !== false ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{
                    objectFit: 'contain',
                    objectPosition: 'center',
                  }}
                  onLoad={() => handleImageLoad(id)}
                  onError={() => handleImageError(id)}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation arrows inside the slider */}
        {swiperInstance && (
          <>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              onClick={() => swiperInstance.slidePrev()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              onClick={() => swiperInstance.slideNext()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Magnifier */}
      <div
        className={`fixed w-80 h-80 border-2 border-gray-300 bg-white shadow-2xl rounded-lg overflow-hidden z-50 pointer-events-none ${
          magnifier.show ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: magnifier.show ? `${magnifier.mouseX - 160}px` : '0px',
          top: magnifier.show ? `${magnifier.mouseY - 160}px` : '0px',
        }}
      >
        <div
          className="w-full h-full bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${magnifier.imageSrc})`,
            backgroundPosition: `${magnifier.x}% ${magnifier.y}%`,
            backgroundSize: '400%',
          }}
        />
      </div>
    </div>
  );
}
