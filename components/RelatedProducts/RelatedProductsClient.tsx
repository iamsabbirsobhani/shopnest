'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { ProductImage } from '@/types';

interface RelatedProductsClientProps {
  currentProductType: string;
  currentProductGender: string;
  currentProductId: string;
}

interface RelatedProduct {
  id: string;
  documentId: string;
  productName: string;
  productPrice: number;
  productImages: ProductImage[];
  inventories: Array<{
    id: string;
    size: { sizeName: string; id: string };
    quantity: number;
  }>;
}

export default function RelatedProductsClient({
  currentProductType,
  currentProductGender,
  currentProductId,
}: RelatedProductsClientProps) {
  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);

        // Build gender filter for related products
        let genderFilter = '';

        if (currentProductGender === 'Male') {
          // For Male category, show products tagged as Male OR Unisex
          genderFilter = `&filters[product_gender][GenderName][$in][0]=Male&filters[product_gender][GenderName][$in][1]=Unisex`;
        } else if (currentProductGender === 'Female') {
          // For Female category, show products tagged as Female OR Unisex
          genderFilter = `&filters[product_gender][GenderName][$in][0]=Female&filters[product_gender][GenderName][$in][1]=Unisex`;
        } else {
          // For Unisex category, show only Unisex products
          genderFilter = `&filters[product_gender][GenderName][$eq]=Unisex`;
        }

        // Fetch related products
        const productsResponse = await fetch(
          `https://apistorehub.azurewebsites.net/api/products?sort=productName&filters[product_type][productTypeName][$eq]=${currentProductType}${genderFilter}&populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
        );
        const productsData = await productsResponse.json();

        // Fetch inventories for each product
        const productsWithInventories = await Promise.all(
          productsData.data.map(
            async (product: {
              id: string;
              documentId: string;
              productName: string;
              productPrice: number;
              productImages: ProductImage[];
            }) => {
              const inventoriesResponse = await fetch(
                `https://apistorehub.azurewebsites.net/api/inventories?filters[product][documentId][$eq]=${product.documentId}&populate=*`,
              );
              const inventoriesData = await inventoriesResponse.json();

              return {
                ...product,
                inventories: inventoriesData.data || [],
              };
            },
          ),
        );

        // Filter out the current product and limit to 6 products
        const filteredProducts = productsWithInventories
          .filter((product) => product.documentId !== currentProductId)
          .slice(0, 6);

        setRelatedProducts(filteredProducts);
      } catch (error) {
        console.error('Error fetching related products:', error);
        setRelatedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (currentProductType && currentProductGender) {
      fetchRelatedProducts();
    }
  }, [currentProductType, currentProductGender, currentProductId]);

  if (loading) {
    return (
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          You might also like
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg aspect-square mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        You might also like
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            imgUrl={
              product.productImages[1]?.formats?.small?.url ||
              product.productImages[0]?.formats?.small?.url ||
              ''
            }
            title={product.productName}
            price={product.productPrice}
            documentId={product.documentId}
            allImages={product.productImages.map(
              (img: ProductImage) => img.formats?.small?.url || img.url,
            )}
            product={{
              id: product.id,
              documentId: product.documentId,
              productName: product.productName,
              productPrice: product.productPrice,
              productImages: product.productImages,
            }}
            inventories={product.inventories}
          />
        ))}
      </div>
    </div>
  );
}
