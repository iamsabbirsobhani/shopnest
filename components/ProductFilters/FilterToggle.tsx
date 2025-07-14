'use client';

import { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';

interface FilterToggleProps {
  onToggleFilters: () => void;
  activeFiltersCount: number;
  totalProducts: number;
  onClearAll: () => void;
}

export default function FilterToggle({
  onToggleFilters,
  activeFiltersCount,
  totalProducts,
  onClearAll,
}: FilterToggleProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        {/* Left side - Filter button and count */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleFilters}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                {activeFiltersCount}
              </span>
            )}
            <ChevronDown className="w-4 h-4" />
          </button>

          <span className="text-sm text-gray-600">
            {totalProducts} products
          </span>
        </div>

        {/* Right side - Clear filters */}
        {activeFiltersCount > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 text-green-600 hover:text-green-700 transition-colors text-sm font-medium"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      {/* Active filters summary */}
      {activeFiltersCount > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-xs text-gray-500">Active filters:</span>
          <div className="flex flex-wrap gap-1">
            {activeFiltersCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                {activeFiltersCount} applied
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
