'use client';

import { Info, Sparkles, Filter } from 'lucide-react';

export default function ShowcaseNotice() {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 mb-8 text-white shadow-xl">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <Filter className="w-4 h-4" />
        </div>
        <h2 className="text-lg font-bold">🔍 Advanced Filtering Demo</h2>
      </div>
      <p className="text-blue-100 text-sm leading-relaxed mb-4">
        This is a <strong>comprehensive filtering system demo</strong>{' '}
        showcasing real-world e-commerce filtering capabilities. The filters
        include price range, size, color, brand, rating, availability, and more.
        In a production application, these filters would be connected to your
        database and provide real-time results.
      </p>
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="bg-white/20 px-2 py-1 rounded-full">Price Range</span>
        <span className="bg-white/20 px-2 py-1 rounded-full">
          Size Selection
        </span>
        <span className="bg-white/20 px-2 py-1 rounded-full">Color Picker</span>
        <span className="bg-white/20 px-2 py-1 rounded-full">Brand Filter</span>
        <span className="bg-white/20 px-2 py-1 rounded-full">
          Rating Filter
        </span>
        <span className="bg-white/20 px-2 py-1 rounded-full">Sort Options</span>
        <span className="bg-white/20 px-2 py-1 rounded-full">
          Mobile Responsive
        </span>
      </div>
    </div>
  );
}
