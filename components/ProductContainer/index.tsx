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
import { Product, ProductResponse } from '@/types';
import { useEffect, useState } from 'react';
import {
  Filter,
  Grid,
  List,
  Star,
  Clock,
  Truck,
  Shield,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Tag,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';

// (old getProducts helper removed; fetching now happens inline with the correct endpoints)

// Get all categories
const getCategories = async () => {
  try {
    const url = `${baseUrl}/api/categories/`;

    console.log('Categories API URL:', url); // Debug log

    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('Non-JSON response:', text);
      throw new Error('API returned non-JSON response');
    }

    const data = await response.json();
    console.log('Categories API Response:', data); // Debug log

    // Handle different response formats
    if (Array.isArray(data)) {
      return data;
    } else if (data.results && Array.isArray(data.results)) {
      return data.results;
    } else if (data.data && Array.isArray(data.data)) {
      return data.data;
    } else {
      console.warn('Unexpected categories response format:', data);
      return [];
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

interface ProductContainerProps {
  gender: string;
  category?: string;
  showCategoryFilter?: boolean;
}

interface CategoryData {
  id: number;
  name: string;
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

// Mock data for enhanced sections
const getQuickStats = (gender: string) => [
  {
    icon: ShoppingBag,
    label: 'Products',
    value: gender === 'Female' ? '2.5k+' : '1.8k+',
    color: 'text-blue-600',
  },
  { icon: Star, label: 'Avg Rating', value: '4.8★', color: 'text-yellow-600' },
  {
    icon: Users,
    label: 'Happy Customers',
    value: '15k+',
    color: 'text-green-600',
  },
  {
    icon: Truck,
    label: 'Free Shipping',
    value: '24/7',
    color: 'text-purple-600',
  },
];

const getSeasonalPromotions = (gender: string) => [
  {
    title: gender === 'Female' ? 'Summer Collection' : 'New Arrivals',
    subtitle: gender === 'Female' ? 'Light & Breathable' : 'Fresh Styles',
    image:
      gender === 'Female'
        ? '/featureProducts/summer.png'
        : '/featureProducts/tshirt.png',
    href: `/products/${gender.toLowerCase()}`,
    gradient:
      gender === 'Female'
        ? 'from-pink-400 to-rose-500'
        : 'from-blue-400 to-indigo-500',
    badge: 'Limited Time',
  },
  {
    title: 'Sale Items',
    subtitle: 'Up to 50% Off',
    image:
      gender === 'Female'
        ? '/featureProducts/blazer.png'
        : '/featureProducts/jeans.png',
    href: `/products/${gender.toLowerCase()}`,
    gradient: 'from-red-400 to-pink-500',
    badge: 'Hot Deal',
  },
];

const PRODUCTS_PER_PAGE = 12; // Reduced for faster loading

export default function ProductContainer({
  gender,
  category,
  showCategoryFilter = false,
}: ProductContainerProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);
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

  // Set mounted to true on client side
  useEffect(() => {
    setMounted(true);
  }, []);

  // Add CSS custom properties for responsive design
  useEffect(() => {
    if (!mounted) return;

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
  }, [mounted]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1) Fetch categories first (needed to resolve category name -> id)
        const categoriesData = await getCategories();
        const safeCategories: CategoryData[] = Array.isArray(categoriesData)
          ? categoriesData
          : [];
        setCategories(safeCategories);

        // 2) Normalize gender for API
        const normalizeGender = (g: string) =>
          g === 'Male' ? 'men' : g === 'Female' ? 'women' : 'unisex';
        const genderParam = normalizeGender(gender);

        // 3) If category provided, decode and use category ID directly
        let productsUrl = '';
        if (category) {
          // Decode URL-encoded category parameter
          const decodedCategory = decodeURIComponent(category);
          console.log('Raw category:', category);
          console.log('Decoded category:', decodedCategory);
          console.log(
            'Available categories:',
            safeCategories.map((c) => ({ id: c.id, name: c.name })),
          );

          // Validate that the category ID exists
          const categoryExists = safeCategories.some(
            (c) => c.id.toString() === decodedCategory,
          );

          if (categoryExists) {
            console.log('Category ID exists, using category-specific endpoint');
            // Endpoint: /api/categories/{categoryId}/products/?gender=
            productsUrl = `${baseUrl}/api/categories/${decodedCategory}/products/?gender=${encodeURIComponent(
              genderParam,
            )}&page=${currentPage}&page_size=${PRODUCTS_PER_PAGE}`;
            console.log('Using category-specific URL:', productsUrl);
          } else {
            console.log('Category ID not found, using fallback');
            // Fallback: fetch by gender only if category ID not found
            productsUrl = `${baseUrl}/api/products/?gender=${encodeURIComponent(
              genderParam,
            )}&page=${currentPage}&page_size=${PRODUCTS_PER_PAGE}`;
            console.log('Using fallback URL:', productsUrl);
          }
        } else {
          // Gender listing page
          productsUrl = `${baseUrl}/api/products/?gender=${encodeURIComponent(
            genderParam,
          )}&page=${currentPage}&page_size=${PRODUCTS_PER_PAGE}`;
          console.log('Using gender-only URL:', productsUrl);
        }

        console.log('Products API URL:', productsUrl);

        // Fetch only current page products with timeout and retry logic
        let response: Response;
        let finalProductsUrl = productsUrl;

        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => {
            console.log('Request timeout - aborting fetch');
            controller.abort();
          }, 10000); // Reduced back to 10 seconds

          response = await fetch(finalProductsUrl, {
            cache: 'no-store',
            signal: controller.signal,
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
          });

          clearTimeout(timeoutId);

          if (controller.signal.aborted) {
            throw new Error('Request was aborted');
          }
        } catch (error) {
          // If category-specific endpoint fails, try general products endpoint
          if (category && finalProductsUrl.includes('/categories/')) {
            console.log(
              'Category endpoint failed, trying general products endpoint',
            );
            finalProductsUrl = `${baseUrl}/api/products/?gender=${encodeURIComponent(
              genderParam,
            )}&page=${currentPage}&page_size=${PRODUCTS_PER_PAGE}`;

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            response = await fetch(finalProductsUrl, {
              cache: 'no-store',
              signal: controller.signal,
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
              },
            });

            clearTimeout(timeoutId);
          } else {
            throw error;
          }
        }

        console.log('Products API Response Status:', response.status);
        console.log(
          'Products API Response Headers:',
          Object.fromEntries(response.headers.entries()),
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.error('Products API Error Response:', errorText);
          throw new Error(
            `HTTP error! status: ${response.status} - ${errorText}`,
          );
        }

        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          const text = await response.text();
          console.error('Non-JSON products response:', text);
          throw new Error('Products API returned non-JSON response');
        }

        const data: ProductResponse = await response.json();

        console.log(`Page ${currentPage} response:`, {
          count: data.count,
          results: data.results?.length || 0,
          next: data.next,
          previous: data.previous,
          firstProduct: data.results?.[0]?.name || 'No products',
        });

        // Set products and pagination info
        let pageProducts: Product[] = Array.isArray(data?.results)
          ? data.results
          : Array.isArray(data)
          ? data
          : [];

        // Filter out unisex products when viewing specific gender pages (women/men)
        // Only show products that match the exact gender
        if (gender === 'Female' || gender === 'Male') {
          const targetGender = gender === 'Female' ? 'women' : 'men';
          pageProducts = pageProducts.filter(
            (product) => product.gender?.toLowerCase() === targetGender,
          );
          // Update count to reflect filtered results
          if (data.count) {
            // Note: This is an approximation since we're filtering client-side
            // The actual count should come from the API, but we filter unisex out
            console.log(
              `Filtered out unisex products. Showing only ${targetGender} products.`,
            );
          }
        }

        setProducts(pageProducts);
        setTotalCount(data.count || 0);
        setHasNextPage(!!data.next);
        setHasPreviousPage(!!data.previous);
      } catch (error) {
        console.error('Error fetching data:', error);

        // Handle different types of errors
        if (error instanceof Error) {
          if (error.name === 'AbortError') {
            console.error(
              'Request timed out after 15 seconds - API is taking too long to respond',
            );
          } else if (error.message.includes('fetch failed')) {
            console.error('Network error - check if Django server is running');
          } else if (error.message.includes('Request was aborted')) {
            console.error('Request was cancelled - API is taking too long');
          } else {
            console.error('API error:', error.message);
          }
        }

        // Set empty arrays on error to prevent crashes
        setCategories([]);
        setProducts([]);
        setTotalCount(0);
        setHasNextPage(false);
        setHasPreviousPage(false);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [gender, category, currentPage]);

  const genderDisplay =
    gender === 'Female' ? 'Women' : gender === 'Male' ? 'Men' : 'Unisex';
  const genderSlug =
    gender === 'Female' ? 'women' : gender === 'Male' ? 'men' : 'unisex';

  // Helper function to get decoded category and find category name
  const getDecodedCategory = () =>
    category ? decodeURIComponent(category) : null;
  const getCategoryName = () => {
    const decodedCategory = getDecodedCategory();
    if (!decodedCategory) return null;
    return (
      categories.find((c) => c.id.toString() === decodedCategory)?.name || null
    );
  };

  const handleFiltersChange = (filters: FilterState) => {
    setActiveFilters(filters);
    setCurrentPage(1); // Reset to first page when filters change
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
    setCurrentPage(1); // Reset to first page when filters are cleared
  };

  // Server-side pagination logic
  const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = Math.min(startIndex + PRODUCTS_PER_PAGE, totalCount);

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

  const quickStats = getQuickStats(gender);
  const seasonalPromotions = getSeasonalPromotions(gender);

  // Debug log for categories and products
  console.log(
    'Categories state:',
    categories,
    'Type:',
    typeof categories,
    'Is Array:',
    Array.isArray(categories),
  );
  console.log(
    'Products state:',
    products,
    'Count:',
    products.length,
    'Type:',
    typeof products,
    'Is Array:',
    Array.isArray(products),
  );

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show loading state while data is being fetched
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {category
              ? `Loading ${getCategoryName() || 'category'} products...`
              : 'Loading products...'}
          </p>
          <p className="text-gray-400 text-sm mt-2">
            This may take a few seconds...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              {category
                ? `${getCategoryName() || 'Category'} Collection`
                : `${genderDisplay}'s Fashion`}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {category
                ? `${getCategoryName() || 'Category'} for ${genderDisplay}`
                : `${genderDisplay}'s Collection`}
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              Discover the latest trends and timeless classics for{' '}
              {genderDisplay.toLowerCase()}
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {quickStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg bg-white/20 ${stat.color.replace(
                        'text-',
                        'text-white',
                      )}`}
                    >
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm opacity-90">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Seasonal Promotions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seasonalPromotions.map((promotion, index) => (
            <Link
              key={index}
              href={promotion.href}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={promotion.image}
                  alt={promotion.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${promotion.gradient} opacity-75 group-hover:opacity-85 transition-opacity duration-300`}
                />

                {/* Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                    <Tag className="w-3 h-3" />
                    {promotion.badge}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-2xl font-bold mb-2">
                      {promotion.title}
                    </h3>
                    <p className="text-lg opacity-90 mb-4">
                      {promotion.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full font-medium group-hover:bg-white group-hover:text-gray-900 transition-all duration-300">
                      Shop Now
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Showcase Notice */}
        <ShowcaseNotice />

        {/* Enhanced Breadcrumbs */}
        <div className="mb-6">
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
                href={`/products/${genderSlug}/${category}`}
                className="hover:text-green-600 transition-colors duration-200"
              >
                <span className="text-sm text-gray-600 hover:text-green-600 capitalize">
                  {getCategoryName() || getDecodedCategory() || category}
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
                className={`flex items-center gap-2 px-5 py-3 sm:py-2 rounded-full text-base font-semibold transition-all duration-200 shadow-sm border-2 border-transparent whitespace-nowrap min-h-[48px] sm:min-h-auto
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
              {Array.isArray(categories) &&
                categories.map((cat: CategoryData) => (
                  <MuiLink
                    key={cat.id}
                    href={`/products/${genderSlug}/${cat.id}`}
                    className={`flex items-center gap-2 px-5 py-3 sm:py-2 rounded-full text-base font-semibold transition-all duration-200 shadow-sm border-2 border-transparent whitespace-nowrap min-h-[48px] sm:min-h-auto
                      ${
                        getDecodedCategory() === cat.id.toString()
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
                    {cat.name}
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
            {products.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-500 text-lg mb-4">
                  No products found
                </div>
                <div className="text-gray-400 text-sm">
                  {category
                    ? `No ${
                        getCategoryName() || 'category'
                      } products available for ${genderDisplay.toLowerCase()}`
                    : `Try adjusting your filters or check back later`}
                </div>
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
                {Array.isArray(products) &&
                  products.map((product) => (
                    <ProductCard
                      key={product.id}
                      imgUrl={
                        product.primary_image?.image_url ||
                        product.images?.[0]?.image_url ||
                        `https://via.placeholder.com/400x600/cccccc/ffffff?text=${encodeURIComponent(
                          product.name || 'Product',
                        )}`
                      }
                      title={product.name}
                      price={parseFloat(product.price)}
                      documentId={product.id.toString()}
                      allImages={(product.images ?? [])
                        .map((img) => img.image_url)
                        .filter((url) => url && url.trim() !== '')}
                      product={product}
                      viewMode={viewMode}
                    />
                  ))}
              </div>
            )}

            {/* Pagination Controls */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                {/* Previous Button */}
                <button
                  onClick={() => {
                    setCurrentPage((prev) => Math.max(prev - 1, 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={!hasPreviousPage}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Previous
                </button>

                {/* Page Numbers */}
                <div className="flex items-center gap-1">
                  {(() => {
                    const pages = [];
                    const maxVisiblePages = 5;

                    if (totalPages <= maxVisiblePages) {
                      // Show all pages if total is small
                      for (let i = 1; i <= totalPages; i++) {
                        pages.push(i);
                      }
                    } else {
                      // Show smart pagination with ellipsis
                      if (currentPage <= 3) {
                        // Near start
                        for (let i = 1; i <= 4; i++) {
                          pages.push(i);
                        }
                        pages.push('...');
                        pages.push(totalPages);
                      } else if (currentPage >= totalPages - 2) {
                        // Near end
                        pages.push(1);
                        pages.push('...');
                        for (let i = totalPages - 3; i <= totalPages; i++) {
                          pages.push(i);
                        }
                      } else {
                        // Middle
                        pages.push(1);
                        pages.push('...');
                        for (
                          let i = currentPage - 1;
                          i <= currentPage + 1;
                          i++
                        ) {
                          pages.push(i);
                        }
                        pages.push('...');
                        pages.push(totalPages);
                      }
                    }

                    return pages.map((page, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (typeof page === 'number') {
                            setCurrentPage(page);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                          currentPage === page
                            ? 'bg-green-600 text-white'
                            : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                        }`}
                        disabled={page === '...'}
                      >
                        {page}
                      </button>
                    ));
                  })()}
                </div>

                {/* Next Button */}
                <button
                  onClick={() => {
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={!hasNextPage}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}

            {/* Products Count Info */}
            {!loading && products.length > 0 && (
              <div className="text-center text-sm text-gray-500 mt-4">
                Showing {startIndex + 1}-{endIndex} of {totalCount} products
              </div>
            )}
          </div>
        </div>

        {/* Trust Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Secure Shopping
            </h3>
            <p className="text-gray-600">
              100% secure payment processing with SSL encryption
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Free shipping on orders over $50 with 2-3 day delivery
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Easy Returns
            </h3>
            <p className="text-gray-600">
              30-day return policy with hassle-free exchanges
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
