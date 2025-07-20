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
import { Product, ProductImage } from '@/types';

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
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Optional: Destructure the product array for simpler usage:
  const currentProduct = product?.[0];
  const images = currentProduct?.productImages || [];

  const handleImageLoad = (imageId: string) => {
    setLoadingStates((prev) => ({ ...prev, [imageId]: false }));
  };

  const handleImageError = (imageId: string) => {
    setLoadingStates((prev) => ({ ...prev, [imageId]: false }));
  };

  // Handle thumbnail hover to change the main image
  const handleThumbnailHover = (index: number) => {
    if (swiperInstance) {
      swiperInstance.slideTo(index);
      setActiveImageIndex(index);
    }
  };

  const [magnifier, setMagnifier] = useState<{
    show: boolean;
    x: number;
    y: number;
    imageSrc: string;
    mouseX: number;
    mouseY: number;
    imageRect: {
      left: number;
      top: number;
      width: number;
      height: number;
    } | null;
    zoomRatio: number;
  }>({
    show: false,
    x: 0,
    y: 0,
    imageSrc: '',
    mouseX: 0,
    mouseY: 0,
    imageRect: null,
    zoomRatio: 4,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    image: ProductImage,
  ) => {
    // Use the highest quality image available for magnifier
    const magnifierImageSrc =
      image.url ||
      image.formats?.large?.url ||
      image.formats?.medium?.url ||
      image.formats?.small?.url;

    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Check if mouse is within the image bounds (including edges)
    const isWithinImage =
      mouseX >= rect.left &&
      mouseX <= rect.right &&
      mouseY >= rect.top &&
      mouseY <= rect.bottom;

    // Always show magnifier when mouse is over the image container
    if (isWithinImage) {
      // Calculate constrained rectangle position (60px radius from mouse)
      const rectangleSize = 120; // 60px radius * 2
      const halfSize = rectangleSize / 2;

      // Constrain rectangle position to stay within image bounds
      let rectangleX = mouseX - halfSize;
      let rectangleY = mouseY - halfSize;

      // Constrain to left edge
      if (rectangleX < rect.left) {
        rectangleX = rect.left;
      }
      // Constrain to right edge
      if (rectangleX + rectangleSize > rect.right) {
        rectangleX = rect.right - rectangleSize;
      }
      // Constrain to top edge
      if (rectangleY < rect.top) {
        rectangleY = rect.top;
      }
      // Constrain to bottom edge
      if (rectangleY + rectangleSize > rect.bottom) {
        rectangleY = rect.bottom - rectangleSize;
      }

      // Calculate the center of the constrained rectangle
      const rectangleCenterX = rectangleX + halfSize;
      const rectangleCenterY = rectangleY + halfSize;

      // Calculate the position within the image (0-100%) for the rectangle center
      const x = ((rectangleCenterX - rect.left) / rect.width) * 100;
      const y = ((rectangleCenterY - rect.top) / rect.height) * 100;

      setMagnifier({
        show: true,
        x,
        y,
        imageSrc: magnifierImageSrc || '',
        mouseX: rectangleX + halfSize, // Use constrained center
        mouseY: rectangleY + halfSize, // Use constrained center
        imageRect: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        },
        zoomRatio: 4,
      });
    } else {
      setMagnifier((prev) => ({ ...prev, show: false }));
    }
  };

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    image: ProductImage,
  ) => {
    // Initialize magnifier when entering the image area
    handleMouseMove(e, image);
  };

  const handleMouseLeave = () => {
    setMagnifier((prev) => ({ ...prev, show: false }));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full">
      {/* Thumbnail Images */}
      <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-hidden">
        {images.map((image, index) => (
          <div key={image.id} className="flex-shrink-0 relative">
            {loadingStates[image.id.toString()] !== false && (
              <Skeleton className="w-20 h-20 rounded" />
            )}
            <Image
              src={
                image.formats?.medium?.url ||
                image.formats?.small?.url ||
                image.url
              }
              alt={currentProduct?.productName || 'Product Image'}
              width={80}
              height={80}
              quality={95}
              className={`w-20 h-20 rounded cursor-pointer border-2 transition-all duration-200 ${
                activeImageIndex === index
                  ? 'border-green-500 scale-105'
                  : 'border-transparent hover:border-green-300'
              } ${
                loadingStates[image.id.toString()] !== false
                  ? 'opacity-0'
                  : 'opacity-100'
              }`}
              style={{
                objectFit: 'cover',
                minWidth: '80px',
                minHeight: '80px',
              }}
              onLoad={() => handleImageLoad(image.id.toString())}
              onError={() => handleImageError(image.id.toString())}
              onMouseEnter={() => handleThumbnailHover(index)}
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
          onSlideChange={(swiper) => {
            setSwiperInstance(swiper);
            setActiveImageIndex(swiper.activeIndex);
          }}
        >
          {images.map((image) => (
            <SwiperSlide key={image.id}>
              <div
                className="relative w-full cursor-crosshair"
                onMouseEnter={(e) => handleMouseEnter(e, image)}
                onMouseMove={(e) => handleMouseMove(e, image)}
                onMouseLeave={handleMouseLeave}
              >
                {loadingStates[image.id.toString()] !== false && (
                  <Skeleton className="w-full h-96 rounded" />
                )}
                <Image
                  src={image.url} // Use original URL for highest quality
                  alt={currentProduct?.productName || 'Product Image'}
                  width={1200}
                  height={1200}
                  quality={100}
                  className={`w-full h-auto rounded transition-opacity duration-300 ${
                    loadingStates[image.id.toString()] !== false
                      ? 'opacity-0'
                      : 'opacity-100'
                  }`}
                  style={{
                    objectFit: 'contain',
                    objectPosition: 'center',
                  }}
                  onLoad={() => handleImageLoad(image.id.toString())}
                  onError={() => handleImageError(image.id.toString())}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                  unoptimized={false}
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

      {/* Dotted Rectangle Overlay */}
      {magnifier.show && (
        <div
          className="fixed pointer-events-none z-40"
          style={{
            left: `${magnifier.mouseX - 60}px`,
            top: `${magnifier.mouseY - 60}px`,
            width: '120px',
            height: '120px',
            background: `
              radial-gradient(circle at 4px 4px, rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              radial-gradient(circle at 4px 4px, rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              rgba(255, 255, 255, 0.15)
            `,
            backgroundSize: '8px 8px, 8px 8px, 100% 100%',
            backgroundPosition: '0 0, 4px 4px, 0 0',
            border: '2px dashed rgba(59, 130, 246, 0.8)',
            borderRadius: '8px',
            backdropFilter: 'blur(1px)',
            boxShadow:
              '0 4px 12px rgba(0, 0, 0, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.3)',
          }}
        />
      )}

      {/* Magnifier Window */}
      {magnifier.show && magnifier.imageRect && (
        <div
          className="fixed w-[600px] h-[600px] border border-gray-300 bg-white shadow-lg rounded overflow-hidden z-50 pointer-events-none"
          style={{
            left: (() => {
              const rightEdge =
                magnifier.imageRect.left + magnifier.imageRect.width + 30;
              const windowWidth = window.innerWidth;
              const magnifierWidth = 600;

              // Always position on the right side, if it goes off-screen, position it at the very right edge
              if (rightEdge + magnifierWidth > windowWidth) {
                return `${windowWidth - magnifierWidth - 20}px`;
              }
              return `${rightEdge}px`;
            })(),
            top: '50px',
          }}
        >
          <Image
            src={magnifier.imageSrc}
            alt="Magnified view"
            width={2400}
            height={2400}
            quality={100}
            className="w-full h-full object-cover"
            style={{
              objectPosition: `${magnifier.x}% ${magnifier.y}%`,
              transform: `scale(${magnifier.zoomRatio})`,
              transformOrigin: `${magnifier.x}% ${magnifier.y}%`,
            }}
            sizes="600px"
            priority
            unoptimized={false}
          />
        </div>
      )}
    </div>
  );
}
