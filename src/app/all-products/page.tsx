'use client';

import { useState, useEffect } from 'react';
import { ProductImage } from '@/types';
import ProductCard from '@/components/ProductCard';
import {
  Filter,
  Grid,
  List,
  Search,
  TrendingUp,
  Star,
  Clock,
  Truck,
  Shield,
  Sparkles,
  ShoppingBag,
  Tag,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

interface ProductData {
  id: string;
  documentId: string;
  productName: string;
  productPrice: number;
  productImages: ProductImage[];
  product_gender?: { GenderName: string };
  product_type?: { productTypeName: string };
  inventories: Array<{
    id: string;
    size: { sizeName: string; id: string };
    quantity: number;
  }>;
}

interface FilterState {
  gender: string[];
  category: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  brands: string[];
  ratings: number[];
  sortBy: string;
  onSale: boolean;
  newArrivals: boolean;
  trending: boolean;
  freeShipping: boolean;
  inStock: boolean;
}

const sortOptions = [
  { value: 'newest', label: 'Newest First', icon: Sparkles },
  { value: 'price-low-high', label: 'Price: Low to High', icon: TrendingUp },
  { value: 'price-high-low', label: 'Price: High to Low', icon: TrendingUp },
  { value: 'rating', label: 'Highest Rated', icon: Star },
  { value: 'popularity', label: 'Most Popular', icon: TrendingUp },
  { value: 'name-a-z', label: 'Name: A to Z', icon: Tag },
  { value: 'name-z-a', label: 'Name: Z to A', icon: Tag },
];

const quickStats = [
  {
    icon: ShoppingBag,
    label: 'Total Products',
    value: '6.3k+',
    color: 'text-blue-600',
  },
  {
    icon: Users,
    label: 'Happy Customers',
    value: '50k+',
    color: 'text-green-600',
  },
  {
    icon: Star,
    label: 'Average Rating',
    value: '4.8★',
    color: 'text-yellow-600',
  },
  {
    icon: Truck,
    label: 'Free Shipping',
    value: '24/7',
    color: 'text-purple-600',
  },
];

const featuredCategories = [
  {
    name: 'Women',
    image: '/hero/1.png',
    href: '/products/women',
    gradient: 'from-pink-400 to-rose-500',
    count: '2.5k+',
  },
  {
    name: 'Men',
    image: '/hero/2.png',
    href: '/products/men',
    gradient: 'from-blue-400 to-indigo-500',
    count: '1.8k+',
  },
  {
    name: 'Kids',
    image: '/home/kids.png',
    href: '/products/kids',
    gradient: 'from-purple-400 to-violet-500',
    count: '800+',
  },
  {
    name: 'Home',
    image: '/hero/home.png',
    href: '/products/home',
    gradient: 'from-orange-400 to-amber-500',
    count: '1.2k+',
  },
];

const PRODUCTS_PER_PAGE = 20;

export default function AllProductsPage() {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    gender: [],
    category: [],
    priceRange: [0, 1000],
    sizes: [],
    colors: [],
    brands: [],
    ratings: [],
    sortBy: 'newest',
    onSale: false,
    newArrivals: false,
    trending: false,
    freeShipping: false,
    inStock: false,
  });

  // Fetch all products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${baseUrl}/api/products?populate=productImages&populate=product_gender&populate=product_type`,
          { cache: 'no-store' },
        );
        const data = await response.json();

        // Fetch inventories for each product
        const productsWithInventories = await Promise.all(
          data.data?.map(async (product: ProductData) => {
            const inventoriesResponse = await fetch(
              `${baseUrl}/api/inventories?filters[product][documentId][$eq]=${product.documentId}&populate=*`,
              { cache: 'no-store' },
            );
            const inventories = await inventoriesResponse.json();
            return {
              ...product,
              inventories: inventories.data || [],
            };
          }) || [],
        );

        setProducts(productsWithInventories);
        setFilteredProducts(productsWithInventories);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.productName.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Gender filter
    if (filters.gender.length > 0) {
      filtered = filtered.filter(
        (product) =>
          product.product_gender &&
          filters.gender.includes(product.product_gender.GenderName),
      );
    }

    // Category filter
    if (filters.category.length > 0) {
      filtered = filtered.filter(
        (product) =>
          product.product_type &&
          filters.category.includes(product.product_type.productTypeName),
      );
    }

    // Price filter
    filtered = filtered.filter(
      (product) =>
        product.productPrice >= filters.priceRange[0] &&
        product.productPrice <= filters.priceRange[1],
    );

    // Sort products
    switch (filters.sortBy) {
      case 'price-low-high':
        filtered.sort((a, b) => a.productPrice - b.productPrice);
        break;
      case 'price-high-low':
        filtered.sort((a, b) => b.productPrice - a.productPrice);
        break;
      case 'name-a-z':
        filtered.sort((a, b) => a.productName.localeCompare(b.productName));
        break;
      case 'name-z-a':
        filtered.sort((a, b) => b.productName.localeCompare(a.productName));
        break;
      default:
        // Keep original order for newest
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [products, searchQuery, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const getActiveFiltersCount = () => {
    return (
      filters.gender.length +
      filters.category.length +
      filters.sizes.length +
      filters.colors.length +
      filters.brands.length +
      filters.ratings.length +
      (filters.onSale ? 1 : 0) +
      (filters.newArrivals ? 1 : 0) +
      (filters.trending ? 1 : 0) +
      (filters.freeShipping ? 1 : 0) +
      (filters.inStock ? 1 : 0) +
      (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0)
    );
  };

  const clearAllFilters = () => {
    setFilters({
      gender: [],
      category: [],
      priceRange: [0, 1000],
      sizes: [],
      colors: [],
      brands: [],
      ratings: [],
      sortBy: 'newest',
      onSale: false,
      newArrivals: false,
      trending: false,
      freeShipping: false,
      inStock: false,
    });
    setSearchQuery('');
  };

  const FilterSection = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
      {children}
    </div>
  );

  const CheckboxFilter = ({
    label,
    checked,
    onChange,
  }: {
    label: string;
    checked: boolean;
    onChange: () => void;
  }) => (
    <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-green-600 rounded border-gray-300 focus:ring-green-500"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );

  // Pagination component
  const Pagination = () => {
    const getPageNumbers = () => {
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
          for (let i = currentPage - 1; i <= currentPage + 1; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(totalPages);
        }
      }

      return pages;
    };

    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
        {/* Page Info */}
        <div className="text-sm text-gray-600">
          Showing {startIndex + 1} to{' '}
          {Math.min(endIndex, filteredProducts.length)} of{' '}
          {filteredProducts.length} products
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              onClick={() => {
                setCurrentPage((prev) => Math.max(prev - 1, 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) => (
                <div key={index}>
                  {page === '...' ? (
                    <span className="px-3 py-2 text-gray-400">
                      <MoreHorizontal className="w-4 h-4" />
                    </span>
                  ) : (
                    <button
                      onClick={() => {
                        setCurrentPage(page as number);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-green-600 text-white'
                          : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => {
                setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Complete Collection
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              All Products
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              Explore our complete collection of fashion, accessories, and
              lifestyle products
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

      {/* Featured Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredCategories.map((cat, index) => (
            <Link
              key={index}
              href={cat.href}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1"
            >
              <div className="relative h-32 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${cat.gradient} opacity-75 group-hover:opacity-85 transition-opacity duration-300`}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-lg font-bold mb-1">{cat.name}</h3>
                    <p className="text-sm opacity-90">{cat.count} Products</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Controls */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-colors ${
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

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-xl transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-xl transition-colors ${
                    viewMode === 'list'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {getActiveFiltersCount() > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">Active filters:</span>
                {filters.gender.map((g) => (
                  <span
                    key={g}
                    className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                  >
                    {g}
                    <button
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          gender: prev.gender.filter((x) => x !== g),
                        }))
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {filters.category.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {c}
                    <button
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          category: prev.category.filter((x) => x !== c),
                        }))
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Main Content with Filters */}
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="hidden md:block w-80 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Filters
                  </h3>
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Clear all
                  </button>
                </div>

                {/* Gender Filter */}
                <FilterSection title="Gender">
                  {['Male', 'Female', 'Unisex'].map((gender) => (
                    <CheckboxFilter
                      key={gender}
                      label={gender}
                      checked={filters.gender.includes(gender)}
                      onChange={() =>
                        setFilters((prev) => ({
                          ...prev,
                          gender: prev.gender.includes(gender)
                            ? prev.gender.filter((g) => g !== gender)
                            : [...prev.gender, gender],
                        }))
                      }
                    />
                  ))}
                </FilterSection>

                {/* Price Range */}
                <FilterSection title="Price Range">
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.priceRange[0]}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            priceRange: [
                              parseInt(e.target.value) || 0,
                              prev.priceRange[1],
                            ],
                          }))
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.priceRange[1]}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            priceRange: [
                              prev.priceRange[0],
                              parseInt(e.target.value) || 1000,
                            ],
                          }))
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                </FilterSection>

                {/* Sort Options */}
                <FilterSection title="Sort By">
                  {sortOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <input
                        type="radio"
                        name="sort"
                        value={option.value}
                        checked={filters.sortBy === option.value}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            sortBy: e.target.value,
                          }))
                        }
                        className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </FilterSection>

                {/* Quick Filters */}
                <FilterSection title="Quick Filters">
                  <CheckboxFilter
                    label="On Sale"
                    checked={filters.onSale}
                    onChange={() =>
                      setFilters((prev) => ({ ...prev, onSale: !prev.onSale }))
                    }
                  />
                  <CheckboxFilter
                    label="New Arrivals"
                    checked={filters.newArrivals}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        newArrivals: !prev.newArrivals,
                      }))
                    }
                  />
                  <CheckboxFilter
                    label="Trending"
                    checked={filters.trending}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        trending: !prev.trending,
                      }))
                    }
                  />
                  <CheckboxFilter
                    label="Free Shipping"
                    checked={filters.freeShipping}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        freeShipping: !prev.freeShipping,
                      }))
                    }
                  />
                  <CheckboxFilter
                    label="In Stock"
                    checked={filters.inStock}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        inStock: !prev.inStock,
                      }))
                    }
                  />
                </FilterSection>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? showFilters
                      ? 'grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'
                    : 'grid-cols-1'
                }`}
              >
                {[...Array(12)].map((_, index) => (
                  <div
                    key={index}
                    className="bg-gray-200 animate-pulse rounded-lg aspect-[3/4]"
                  />
                ))}
              </div>
            ) : (
              <>
                {currentProducts.length > 0 ? (
                  <>
                    <div
                      className={`grid gap-6 ${
                        viewMode === 'grid'
                          ? showFilters
                            ? 'grid-cols-2 lg:grid-cols-3'
                            : 'grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'
                          : 'grid-cols-1'
                      }`}
                    >
                      {currentProducts.map((product: ProductData) => (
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
                            (img: ProductImage) =>
                              img.formats?.small?.url || img.url,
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

                    {/* Pagination */}
                    <Pagination />
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-gray-500 text-lg mb-2">
                      No products found
                    </div>
                    <p className="text-gray-400 text-sm mb-4">
                      Try adjusting your filters or search terms
                    </p>
                    <button
                      onClick={clearAllFilters}
                      className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Trust Features */}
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
