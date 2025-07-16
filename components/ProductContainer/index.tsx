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

  const quickStats = getQuickStats(gender);
  const seasonalPromotions = getSeasonalPromotions(gender);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              {category
                ? `${category} Collection`
                : `${genderDisplay}'s Fashion`}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {category
                ? `${category} for ${genderDisplay}`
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
              {categories.data?.map((cat: CategoryData) => (
                <MuiLink
                  key={cat.id}
                  href={`/products/${genderSlug}/${cat.productTypeName.toLowerCase()}`}
                  className={`flex items-center gap-2 px-5 py-3 sm:py-2 rounded-full text-base font-semibold transition-all duration-200 shadow-sm border-2 border-transparent whitespace-nowrap min-h-[48px] sm:min-h-auto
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
