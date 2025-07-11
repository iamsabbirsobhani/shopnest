'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Skeleton } from '@heroui/react';
import { useState } from 'react';

export default function LogoWithSkeleton() {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div>
      <Link href="/">
        <div className="relative">
          {!imageLoaded && <Skeleton className="w-[200px] h-[100px] rounded" />}
          <Image
            src="/images/buy-more-logo-2px.png"
            alt="Logo"
            width={200}
            height={100}
            className={`transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
        </div>
      </Link>
    </div>
  );
}
