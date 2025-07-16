'use client';

import Breadcrumbs from '@mui/joy/Breadcrumbs';
import MuiLink from '@mui/joy/Link';
import Typography from '@mui/joy/Typography';
import HomeIcon from '@mui/icons-material/Home';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ProductCard from '../ProductCard';
import ProductFilters from '../ProductFilters';
import FilterToggle from '../ProductFilters/FilterToggle';
import ShowcaseNotice from '../ProductFilters/ShowcaseNotice';
import { ProductImage } from '@/types';
import { useEffect, useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

const getProducts = async (gender: string, category?: string) => {
  try {
    let url = `${baseUrl}/api/products?populate=productImages&populate=product_gender&populate=product_type`;

    // Add gender filter
    if (gender === 'Male') {
      // For Male category, show products tagged as Male OR Unisex
      url += `&filters[product_gender][GenderName][$in][0]=Male&filters[product_gender][GenderName][$in][1]=Unisex`;
    } else if (gender === 'Female') {
      // For Female category, show products tagged as Female OR Unisex
      url += `&filters[product_gender][GenderName][$in][0]=Female&filters[product_gender][GenderName][$in][1]=Unisex`;
    } else {
      // For Unisex category, show only Unisex products
      url += `&filters[product_gender][GenderName][$eq]=Unisex`;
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

interface ProductData {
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

interface CategoryData {
  id: string;
  productTypeName: string;
}

interface FilterState {
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  brands: string[];
  ratings: number[];
  availability: string[];
  sortBy: string;
  onSale: boolean;
  newArrivals: boolean;
  trending: boolean;
  freeShipping: boolean;
  inStock: boolean;
}

export default function ProductContainer({
  gender,
  category,
  showCategoryFilter = false,
}: ProductContainerProps) {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [categories, setCategories] = useState<{ data?: CategoryData[] }>({});
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    sizes: [],
    colors: [],
    brands: [],
    ratings: [],
    availability: [],
    sortBy: 'newest',
    onSale: false,
    newArrivals: false,
    trending: false,
    freeShipping: false,
    inStock: false,
  });

  // Add CSS custom properties for responsive design
  useEffect(() => {
    const updateViewportUnits = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Calculate dynamic values based on viewport
      const sidebarWidth = Math.min(Math.max(vw * 0.2, 240), 384); // 20% of viewport, min 240px, max 384px
      const productGap = vw > 1536 ? 24 : vw > 1024 ? 20 : vw > 768 ? 16 : 12; // Responsive gaps

      document.documentElement.style.setProperty(
        '--sidebar-width',
        `${sidebarWidth}px`,
      );
      document.documentElement.style.setProperty(
        '--product-gap',
        `${productGap}px`,
      );
      document.documentElement.style.setProperty('--viewport-width', `${vw}px`);
      document.documentElement.style.setProperty(
        '--viewport-height',
        `${vh}px`,
      );
    };

    updateViewportUnits();
    window.addEventListener('resize', updateViewportUnits);
    return () => window.removeEventListener('resize', updateViewportUnits);
  }, []);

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

        setProducts(productsWithInventoriesData);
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

  const handleFiltersChange = (filters: FilterState) => {
    setActiveFilters(filters);
  };

  const clearAllFilters = () => {
    setActiveFilters({
      priceRange: [0, 1000],
      sizes: [],
      colors: [],
      brands: [],
      ratings: [],
      availability: [],
      sortBy: 'newest',
      onSale: false,
      newArrivals: false,
      trending: false,
      freeShipping: false,
      inStock: false,
    });
  };

  const getActiveFiltersCount = () => {
    // Ensure all properties exist with fallback values
    const filters = activeFilters || {
      priceRange: [0, 1000],
      sizes: [],
      colors: [],
      brands: [],
      ratings: [],
      availability: [],
      sortBy: 'newest',
      onSale: false,
      newArrivals: false,
      trending: false,
      freeShipping: false,
      inStock: false,
    };

    return (
      (filters.sizes?.length > 0 ? 1 : 0) +
      (filters.colors?.length > 0 ? 1 : 0) +
      (filters.brands?.length > 0 ? 1 : 0) +
      (filters.ratings?.length > 0 ? 1 : 0) +
      (filters.sortBy !== 'newest' ? 1 : 0) +
      (filters.onSale ? 1 : 0) +
      (filters.newArrivals ? 1 : 0) +
      (filters.trending ? 1 : 0) +
      (filters.freeShipping ? 1 : 0) +
      (filters.inStock ? 1 : 0) +
      (filters.priceRange?.[0] > 0 || filters.priceRange?.[1] < 1000 ? 1 : 0)
    );
  };

  return (
    <div className="max-w-7xl mx-auto mt-[3vh] px-4 sm:px-6 lg:px-8">
      {/* Showcase Notice */}
      <ShowcaseNotice />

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
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 mr-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </span>
            Shop by Category
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <MuiLink
              href={`/products/${genderSlug}`}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-base font-semibold transition-all duration-200 shadow-sm border-2 border-transparent whitespace-nowrap
                ${
                  !category
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-green-50 border-gray-200'
                }
              `}
            >
              <svg
                className="w-5 h-5 text-green-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 12h8M12 8v8"
                />
              </svg>
              All
            </MuiLink>
            {categories.data?.map((cat: CategoryData) => (
              <MuiLink
                key={cat.id}
                href={`/products/${genderSlug}/${cat.productTypeName.toLowerCase()}`}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-base font-semibold transition-all duration-200 shadow-sm border-2 border-transparent whitespace-nowrap
                    ${
                      category?.toLowerCase() ===
                      cat.productTypeName.toLowerCase()
                        ? 'bg-green-600 text-white shadow-md'
                        : 'bg-white text-gray-700 hover:bg-green-50 border-gray-200'
                    }
                  `}
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-green-500 mr-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </span>
                {cat.productTypeName}
              </MuiLink>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <FilterToggle
          onToggleFilters={() => setShowFilters(!showFilters)}
          activeFiltersCount={getActiveFiltersCount()}
          totalProducts={products.length}
          onClearAll={clearAllFilters}
        />
      </div>

      {/* Desktop Filter Controls */}
      <div className="hidden md:flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              showFilters
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {getActiveFiltersCount() > 0 && (
              <span className="bg-white text-green-600 text-xs px-2 py-1 rounded-full font-bold">
                {getActiveFiltersCount()}
              </span>
            )}
          </button>

          <span className="text-sm text-gray-600">
            {products.length} products
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content with Filters */}
      <div className="flex gap-4 lg:gap-6">
        {/* Desktop Filters Sidebar */}
        {showFilters && (
          <div className="hidden md:block w-64 lg:w-72 xl:w-80 2xl:w-96 flex-shrink-0">
            <ProductFilters
              onFiltersChange={handleFiltersChange}
              totalProducts={products.length}
            />
          </div>
        )}

        {/* Mobile Filters Overlay */}
        {showFilters && (
          <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
            <div className="absolute right-0 top-0 h-full w-80 bg-white">
              <ProductFilters
                onFiltersChange={handleFiltersChange}
                totalProducts={products.length}
                isMobile={true}
                onClose={() => setShowFilters(false)}
              />
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div
              className={`grid gap-3 sm:gap-4 lg:gap-6 ${
                viewMode === 'grid'
                  ? showFilters
                    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
                  : 'grid-cols-1'
              }`}
            >
              {[...Array(10)].map((_, index) => (
                <div
                  key={index}
                  className={`bg-gray-200 animate-pulse rounded-lg ${
                    viewMode === 'grid' ? 'aspect-[3/4]' : 'h-32'
                  }`}
                />
              ))}
            </div>
          ) : (
            <div
              className={`grid gap-3 sm:gap-4 lg:gap-6 ${
                viewMode === 'grid'
                  ? showFilters
                    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
                  : 'grid-cols-1'
              }`}
            >
              {products.map((product: ProductData) => (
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
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}

          {/* No Products Message */}
          {!loading && (!products || products.length === 0) && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-2">
                No products found
              </div>
              <p className="text-gray-400 text-sm">
                {category
                  ? `No ${category} products available for ${genderDisplay.toLowerCase()}`
                  : `No products available for ${genderDisplay.toLowerCase()}`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
