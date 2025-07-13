'use client';

import Breadcrumbs from '@mui/joy/Breadcrumbs';
import MuiLink from '@mui/joy/Link';
import Typography from '@mui/joy/Typography';
import HomeIcon from '@mui/icons-material/Home';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ProductCard from '../ProductCard';
import { ProductImage } from '@/types';
import { useEffect, useState } from 'react';

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

const getProducts = async (gender: string, category?: string) => {
  try {
    let url = `${baseUrl}/api/products?populate=productImages&populate=product_gender&populate=product_type`;

    // Add gender filter
    if (gender === 'Male' || gender === 'Female') {
      url += `&filters[product_gender][GenderName][$eq]=${gender}`;
    } else {
      // For Unisex, include both Male and Female
      url += `&filters[product_gender][GenderName][$in][0]=Male&filters[product_gender][GenderName][$in][1]=Female`;
    }

    // Add category filter if provided
    if (category) {
      url += `&filters[product_type][productTypeName][$eqi]=${category}`;
    }

    console.log('API URL:', url); // Debug log

    const response = await fetch(url, { cache: 'no-store' });
    const data = await response.json();
    console.log('API Response:', data); // Debug log
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return { data: [] }; // Fallback to avoid crashes
  }
};

// Get inventories for a product
const getInventories = async (documentId: string) => {
  try {
    const res = await fetch(
      `${baseUrl}/api/inventories?filters[product][documentId][$eq]=${documentId}&populate=*`,
      { cache: 'no-store' },
    );
    const inventories = await res.json();
    return inventories.data || [];
  } catch (error) {
    console.error('Error fetching inventories:', error);
    return [];
  }
};

// Get all categories
const getCategories = async () => {
  try {
    const url = `${baseUrl}/api/product-types?populate=*`;

    console.log('Categories API URL:', url); // Debug log

    const response = await fetch(url, { cache: 'no-store' });
    const data = await response.json();
    console.log('Categories API Response:', data); // Debug log
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return { data: [] };
  }
};

interface ProductContainerProps {
  gender: string;
  category?: string;
  showCategoryFilter?: boolean;
}

export default function ProductContainer({
  gender,
  category,
  showCategoryFilter = false,
}: ProductContainerProps) {
  const [categories, setCategories] = useState<{
    data: Array<{ id: string; productTypeName: string }>;
  }>({ data: [] });
  const [productsWithInventories, setProductsWithInventories] = useState<
    Array<{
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
    }>
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const productsData = await getProducts(gender, category);
        const categoriesData = await getCategories();

        setCategories(categoriesData);

        // Fetch inventories for each product
        const productsWithInventoriesData = await Promise.all(
          productsData.data?.map(
            async (product: {
              id: string;
              documentId: string;
              productName: string;
              productPrice: number;
              productImages: ProductImage[];
            }) => {
              const inventories = await getInventories(product.documentId);
              return {
                ...product,
                inventories,
              };
            },
          ) || [],
        );

        setProductsWithInventories(productsWithInventoriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [gender, category]);

  const genderDisplay =
    gender === 'Female' ? 'Women' : gender === 'Male' ? 'Men' : 'Unisex';
  const genderSlug =
    gender === 'Female' ? 'women' : gender === 'Male' ? 'men' : 'unisex';

  return (
    <div className="max-w-7xl mx-auto mt-[3vh] px-4 sm:px-6 lg:px-8">
      {/* Enhanced Breadcrumbs */}
      <div className="mb-6 mt-4">
        <Breadcrumbs
          aria-label="breadcrumbs"
          separator={<ChevronRightIcon fontSize="small" />}
          sx={{
            '--Breadcrumbs-gap': '8px',
            '--Breadcrumbs-separatorColor': '#9CA3AF',
          }}
        >
          <MuiLink
            color="primary"
            href="/"
            className="hover:text-green-600 transition-colors duration-200"
          >
            <div className="text-sm flex items-center text-gray-600 hover:text-green-600">
              <HomeIcon fontSize="small" className="w-4 h-4 mr-1" />
              Buy More
            </div>
          </MuiLink>

          <MuiLink
            color="primary"
            href={`/products/${genderSlug}`}
            className="hover:text-green-600 transition-colors duration-200"
          >
            <span className="text-sm text-gray-600 hover:text-green-600">
              {genderDisplay}
            </span>
          </MuiLink>

          {category && (
            <MuiLink
              color="primary"
              href={`/products/${genderSlug}/${category.toLowerCase()}`}
              className="hover:text-green-600 transition-colors duration-200"
            >
              <span className="text-sm text-gray-600 hover:text-green-600 capitalize">
                {category}
              </span>
            </MuiLink>
          )}

          {!category && (
            <Typography>
              <span className="text-sm font-medium text-gray-900">
                All Products
              </span>
            </Typography>
          )}
        </Breadcrumbs>
      </div>

      {/* Category Filter Section */}
      {showCategoryFilter && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Categories
          </h2>
          <div className="flex flex-wrap gap-3">
            <MuiLink
              href={`/products/${genderSlug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                !category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </MuiLink>
            {categories.data?.map(
              (cat: { id: string; productTypeName: string }) => (
                <MuiLink
                  key={cat.id}
                  href={`/products/${genderSlug}/${cat.productTypeName.toLowerCase()}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    category?.toLowerCase() ===
                    cat.productTypeName.toLowerCase()
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.productTypeName}
                </MuiLink>
              ),
            )}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
          {[...Array(10)].map((_, index) => (
            <div
              key={index}
              className="bg-gray-200 animate-pulse rounded-lg aspect-[3/4]"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
          {productsWithInventories.map(
            (product: {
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
            }) => (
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
            ),
          )}
        </div>
      )}

      {/* No Products Message */}
      {!loading &&
        (!productsWithInventories || productsWithInventories.length === 0) && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-2">No products found</div>
            <p className="text-gray-400 text-sm">
              {category
                ? `No ${category} products available for ${genderDisplay.toLowerCase()}`
                : `No products available for ${genderDisplay.toLowerCase()}`}
            </p>
          </div>
        )}
    </div>
  );
}
