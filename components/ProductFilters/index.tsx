'use client';

import { useState, useEffect } from 'react';
import {
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Star,
  Check,
  SlidersHorizontal,
  Sparkles,
  Zap,
  Tag,
  Palette,
  Ruler,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';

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

interface ProductFiltersProps {
  onFiltersChange: (filters: FilterState) => void;
  totalProducts: number;
  isMobile?: boolean;
  onClose?: () => void;
}

const mockSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];
const mockColors = [
  'Black',
  'White',
  'Red',
  'Blue',
  'Green',
  'Yellow',
  'Pink',
  'Purple',
  'Orange',
  'Brown',
  'Gray',
  'Navy',
  'Beige',
  'Cream',
  'Gold',
  'Silver',
];
const mockBrands = [
  'Nike',
  'Adidas',
  'Puma',
  'Under Armour',
  'New Balance',
  'Converse',
  'Vans',
  'Reebok',
  'ASICS',
  'Brooks',
  'Saucony',
  'Hoka',
];

const sortOptions = [
  { value: 'newest', label: 'Newest First', icon: Sparkles },
  { value: 'price-low-high', label: 'Price: Low to High', icon: TrendingUp },
  { value: 'price-high-low', label: 'Price: High to Low', icon: TrendingUp },
  { value: 'rating', label: 'Highest Rated', icon: Star },
  { value: 'popularity', label: 'Most Popular', icon: Zap },
  { value: 'name-a-z', label: 'Name: A to Z', icon: Tag },
  { value: 'name-z-a', label: 'Name: Z to A', icon: Tag },
];

export default function ProductFilters({
  onFiltersChange,
  totalProducts,
  isMobile = false,
  onClose,
}: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 500],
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

  const [expandedSections, setExpandedSections] = useState({
    price: true,
    size: true,
    color: true,
    brand: true,
    rating: true,
    availability: true,
    features: true,
  });

  const [priceInputs, setPriceInputs] = useState({
    min: filters.priceRange[0],
    max: filters.priceRange[1],
  });

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const updatePriceRange = (min: number, max: number) => {
    setFilters((prev) => ({
      ...prev,
      priceRange: [min, max],
    }));
    setPriceInputs({ min, max });
  };

  const handlePriceInputChange = (type: 'min' | 'max', value: string) => {
    const numValue = parseInt(value) || 0;
    setPriceInputs((prev) => ({
      ...prev,
      [type]: numValue,
    }));
  };

  const handlePriceInputBlur = () => {
    const min = Math.max(0, Math.min(priceInputs.min, priceInputs.max));
    const max = Math.max(min, priceInputs.max);
    updatePriceRange(min, max);
  };

  const toggleArrayFilter = (filterType: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: (prev[filterType] as string[]).includes(value)
        ? (prev[filterType] as string[]).filter((item) => item !== value)
        : [...(prev[filterType] as string[]), value],
    }));
  };

  const toggleBooleanFilter = (filterType: keyof FilterState) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: !prev[filterType],
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      priceRange: [0, 500],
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
    setPriceInputs({ min: 0, max: 500 });
  };

  const getActiveFiltersCount = () => {
    return (
      (filters.sizes.length > 0 ? 1 : 0) +
      (filters.colors.length > 0 ? 1 : 0) +
      (filters.brands.length > 0 ? 1 : 0) +
      (filters.ratings.length > 0 ? 1 : 0) +
      (filters.onSale ? 1 : 0) +
      (filters.newArrivals ? 1 : 0) +
      (filters.trending ? 1 : 0) +
      (filters.freeShipping ? 1 : 0) +
      (filters.inStock ? 1 : 0) +
      (filters.priceRange[0] > 0 || filters.priceRange[1] < 500 ? 1 : 0)
    );
  };

  const FilterSection = ({
    title,
    children,
    section,
    icon: Icon,
  }: {
    title: string;
    children: React.ReactNode;
    section: keyof typeof expandedSections;
    icon?: React.ComponentType<{ className?: string }>;
  }) => (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => toggleSection(section)}
        className="flex items-center justify-between w-full py-4 text-left hover:text-green-600 transition-colors"
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4" />}
          <span className="font-medium text-gray-900">{title}</span>
        </div>
        {expandedSections[section] ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      {expandedSections[section] && (
        <div className="pb-4 space-y-3">{children}</div>
      )}
    </div>
  );

  const CheckboxFilter = ({
    label,
    checked,
    onChange,
    count,
  }: {
    label: string;
    checked: boolean;
    onChange: () => void;
    count?: number;
  }) => (
    <label className="flex items-center gap-3 cursor-pointer group hover:text-green-600 transition-colors">
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={`w-4 h-4 border-2 rounded flex items-center justify-center transition-all ${
            checked
              ? 'bg-green-600 border-green-600'
              : 'border-gray-300 group-hover:border-green-500'
          }`}
        >
          {checked && <Check className="w-3 h-3 text-white" />}
        </div>
      </div>
      <span className="text-sm flex-1">{label}</span>
      {count !== undefined && (
        <span className="text-xs text-gray-500">({count})</span>
      )}
    </label>
  );

  const RadioFilter = ({
    label,
    value,
    checked,
    onChange,
    icon: Icon,
  }: {
    label: string;
    value: string;
    checked: boolean;
    onChange: () => void;
    icon?: React.ComponentType<{ className?: string }>;
  }) => (
    <label className="flex items-center gap-3 cursor-pointer group hover:text-green-600 transition-colors">
      <div className="relative">
        <input
          type="radio"
          name="sort"
          value={value}
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={`w-4 h-4 border-2 rounded-full flex items-center justify-center transition-all ${
            checked
              ? 'border-green-600'
              : 'border-gray-300 group-hover:border-green-500'
          }`}
        >
          {checked && <div className="w-2 h-2 bg-green-600 rounded-full" />}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-1">
        {Icon && <Icon className="w-4 h-4" />}
        <span className="text-sm">{label}</span>
      </div>
    </label>
  );

  const ColorFilter = ({ color }: { color: string }) => {
    const isSelected = filters.colors.includes(color);
    const colorMap: { [key: string]: string } = {
      Black: 'bg-black',
      White: 'bg-white border border-gray-300',
      Red: 'bg-red-500',
      Blue: 'bg-blue-500',
      Green: 'bg-green-500',
      Yellow: 'bg-yellow-400',
      Pink: 'bg-pink-400',
      Purple: 'bg-purple-500',
      Orange: 'bg-orange-500',
      Brown: 'bg-amber-800',
      Gray: 'bg-gray-500',
      Navy: 'bg-blue-900',
      Beige: 'bg-amber-100',
      Cream: 'bg-yellow-50',
      Gold: 'bg-yellow-300',
      Silver: 'bg-gray-300',
    };

    return (
      <button
        onClick={() => toggleArrayFilter('colors', color)}
        className={`w-8 h-8 rounded-full ${
          colorMap[color] || 'bg-gray-300'
        } border-2 transition-all ${
          isSelected
            ? 'border-green-600 scale-110 shadow-lg'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        title={color}
      />
    );
  };

  const SizeFilter = ({ size }: { size: string }) => {
    const isSelected = filters.sizes.includes(size);
    return (
      <button
        onClick={() => toggleArrayFilter('sizes', size)}
        className={`px-3 py-2 text-sm font-medium rounded-lg border-2 transition-all ${
          isSelected
            ? 'border-green-600 bg-green-50 text-green-700'
            : 'border-gray-300 bg-white text-gray-700 hover:border-green-500 hover:bg-green-50'
        }`}
      >
        {size}
      </button>
    );
  };

  const RatingFilter = ({ rating }: { rating: number }) => {
    const isSelected = filters.ratings.includes(rating);
    return (
      <button
        onClick={() => toggleArrayFilter('ratings', rating.toString())}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all ${
          isSelected
            ? 'border-green-600 bg-green-50 text-green-700'
            : 'border-gray-300 bg-white text-gray-700 hover:border-green-500 hover:bg-green-50'
        }`}
      >
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${
                i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-sm">& up</span>
      </button>
    );
  };

  return (
    <div
      className={`bg-white ${
        isMobile ? 'w-full' : 'w-80'
      } border-r border-gray-200 h-full overflow-y-auto`}
    >
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            {getActiveFiltersCount() > 0 && (
              <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                {getActiveFiltersCount()}
              </span>
            )}
          </div>
          {isMobile && onClose && (
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <span>{totalProducts} products</span>
          {getActiveFiltersCount() > 0 && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1 text-green-600 hover:text-green-700 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Filter Sections */}
      <div className="p-4 space-y-2">
        {/* Sort By */}
        <FilterSection title="Sort By" section="price" icon={SlidersHorizontal}>
          <div className="space-y-2">
            {sortOptions.map((option) => (
              <RadioFilter
                key={option.value}
                label={option.label}
                value={option.value}
                checked={filters.sortBy === option.value}
                onChange={() =>
                  setFilters((prev) => ({ ...prev, sortBy: option.value }))
                }
                icon={option.icon}
              />
            ))}
          </div>
        </FilterSection>

        {/* Price Range */}
        <FilterSection title="Price Range" section="price" icon={Tag}>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceInputs.min}
                onChange={(e) => handlePriceInputChange('min', e.target.value)}
                onBlur={handlePriceInputBlur}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Min"
              />
              <span className="text-gray-500">-</span>
              <input
                type="number"
                value={priceInputs.max}
                onChange={(e) => handlePriceInputChange('max', e.target.value)}
                onBlur={handlePriceInputBlur}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Max"
              />
            </div>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="500"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  updatePriceRange(
                    filters.priceRange[0],
                    parseInt(e.target.value),
                  )
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>$0</span>
                <span>${filters.priceRange[1]}</span>
              </div>
            </div>
          </div>
        </FilterSection>

        {/* Size */}
        <FilterSection title="Size" section="size" icon={Ruler}>
          <div className="grid grid-cols-4 gap-2">
            {mockSizes.map((size) => (
              <SizeFilter key={size} size={size} />
            ))}
          </div>
        </FilterSection>

        {/* Color */}
        <FilterSection title="Color" section="color" icon={Palette}>
          <div className="grid grid-cols-8 gap-2">
            {mockColors.map((color) => (
              <ColorFilter key={color} color={color} />
            ))}
          </div>
        </FilterSection>

        {/* Brand */}
        <FilterSection title="Brand" section="brand" icon={Tag}>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {mockBrands.map((brand) => (
              <CheckboxFilter
                key={brand}
                label={brand}
                checked={filters.brands.includes(brand)}
                onChange={() => toggleArrayFilter('brands', brand)}
                count={Math.floor(Math.random() * 50) + 10}
              />
            ))}
          </div>
        </FilterSection>

        {/* Rating */}
        <FilterSection title="Rating" section="rating" icon={Star}>
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <RatingFilter key={rating} rating={rating} />
            ))}
          </div>
        </FilterSection>

        {/* Features */}
        <FilterSection title="Features" section="features" icon={Sparkles}>
          <div className="space-y-3">
            <CheckboxFilter
              label="On Sale"
              checked={filters.onSale}
              onChange={() => toggleBooleanFilter('onSale')}
            />
            <CheckboxFilter
              label="New Arrivals"
              checked={filters.newArrivals}
              onChange={() => toggleBooleanFilter('newArrivals')}
            />
            <CheckboxFilter
              label="Trending"
              checked={filters.trending}
              onChange={() => toggleBooleanFilter('trending')}
            />
            <CheckboxFilter
              label="Free Shipping"
              checked={filters.freeShipping}
              onChange={() => toggleBooleanFilter('freeShipping')}
            />
            <CheckboxFilter
              label="In Stock"
              checked={filters.inStock}
              onChange={() => toggleBooleanFilter('inStock')}
            />
          </div>
        </FilterSection>
      </div>

      {/* Mobile Apply Button */}
      {isMobile && (
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <button
            onClick={onClose}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Apply Filters ({getActiveFiltersCount()})
          </button>
        </div>
      )}
    </div>
  );
}
