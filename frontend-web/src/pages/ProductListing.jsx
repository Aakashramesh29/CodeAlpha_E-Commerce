import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Star, X, RotateCcw, ChevronDown, Grid, Sliders } from 'lucide-react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';
import { CardSkeleton } from '../components/Skeleton';
import { formatCurrency } from '../utils/formatters';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [rating, setRating] = useState(searchParams.get('rating') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  
  // Mobile filter toggle
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    setCategory(searchParams.get('category') || 'All');
    setSearch(searchParams.get('search') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setRating(searchParams.get('rating') || '');
    setSort(searchParams.get('sort') || 'newest');
  }, [searchParams]);

  // Build params and query API
  const fetchFilteredProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (category && category !== 'All') params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (rating) params.rating = rating;
      if (sort) params.sort = sort;

      const { data } = await API.get('/products', { params });
      if (data.success) {
        setProducts(data.products);
        if (data.categories) {
          setCategories(data.categories);
        }
      }
    } catch (error) {
      console.error('Error loading products list:', error.message);
    } finally {
      setLoading(false);
    }
  }, [category, search, minPrice, maxPrice, rating, sort]);

  useEffect(() => {
    fetchFilteredProducts();
  }, [fetchFilteredProducts]);

  // Set Search Params in URL
  const updateURL = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
    setCategory('All');
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setRating('');
    setSort('newest');
    setIsMobileFiltersOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Page Title & Search Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200/50 pb-5 gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900">
            {category === 'All' ? 'Explore Premium Catalog' : `${category} Collection`}
          </h1>
          <p className="text-xs text-slate-400 font-bold mt-1 font-heading">
            {loading ? 'Discovering items...' : `Showing ${products.length} elegant products`}
          </p>
        </div>

        {/* Sorting Dropdown & Mobile Toggle */}
        <div className="flex items-center gap-3 self-end sm:self-center w-full sm:w-auto justify-between sm:justify-end">
          <button
            onClick={() => setIsMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 hover:border-brand-500/20 text-slate-700 text-sm font-semibold transition-all shadow-soft"
          >
            <Sliders className="w-4 h-4 text-brand-600" />
            Filters
          </button>

          <div className="flex items-center gap-2 relative bg-white border border-zinc-200/60 rounded-xl px-3 py-2 shadow-soft hover:border-zinc-300 transition-colors">
            <span className="text-xs font-bold text-slate-400">Sort By:</span>
            <select
              value={sort}
              onChange={(e) => updateURL('sort', e.target.value)}
              className="text-sm font-bold text-slate-800 focus:outline-none bg-transparent cursor-pointer"
            >
              <option value="newest">New Arrivals</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="topRated">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Filter-Grid Layout */}
      <div className="flex gap-8 items-start relative">
        
        {/* ================= DESKTOP SIDEBAR FILTERS ================= */}
        <aside className="hidden lg:flex flex-col gap-6 w-64 bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-soft shrink-0 sticky top-24">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm font-black uppercase text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-600" />
              Advanced Filters
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Category List */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Category</h4>
            <div className="flex flex-col gap-2">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => updateURL('category', cat)}
                  className={`text-sm font-semibold text-left py-1.5 px-3 rounded-lg transition-all ${
                    category === cat
                      ? 'bg-brand-50 text-brand-700 font-bold border-l-[3px] border-brand-600 pl-2.5'
                      : 'text-slate-500 hover:text-brand-600 hover:bg-zinc-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Price Range Filter */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Price Range</h4>
            <div className="flex items-center gap-3">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => updateURL('minPrice', e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1.5 px-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
              />
              <span className="text-slate-400 text-xs font-bold">—</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => updateURL('maxPrice', e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1.5 px-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
              />
            </div>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Ratings Selector */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Customer Review</h4>
            <div className="flex flex-col gap-1.5">
              {[4, 3, 2].map((stars) => (
                <button
                  key={stars}
                  onClick={() => updateURL('rating', stars)}
                  className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg text-sm font-semibold hover:bg-zinc-50 text-slate-500 hover:text-slate-800 transition-colors ${
                    rating === String(stars) ? 'bg-zinc-100/70 text-slate-800 font-bold' : ''
                  }`}
                >
                  <div className="flex items-center text-amber-400 gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < stars ? 'fill-current' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold">& Up</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ================= PRODUCTS GRID DISPLAY ================= */}
        <div className="flex-1">
          {/* Active Tags */}
          {(category !== 'All' || search || minPrice || maxPrice || rating) && (
            <div className="flex flex-wrap gap-2 mb-6 items-center">
              <span className="text-xs font-bold text-slate-400 mr-1 uppercase">Active filters:</span>
              
              {category !== 'All' && (
                <span className="flex items-center gap-1 px-3 py-1 bg-brand-50 text-brand-700 text-xs font-bold rounded-lg border border-brand-100">
                  {category}
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => updateURL('category', '')} />
                </span>
              )}

              {search && (
                <span className="flex items-center gap-1 px-3 py-1 bg-zinc-100 text-slate-700 text-xs font-bold rounded-lg border border-zinc-200">
                  Search: "{search}"
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => updateURL('search', '')} />
                </span>
              )}

              {(minPrice || maxPrice) && (
                <span className="flex items-center gap-1 px-3 py-1 bg-zinc-100 text-slate-700 text-xs font-bold rounded-lg border border-zinc-200">
                  Price: {minPrice ? formatCurrency(minPrice) : '₹0'} - {maxPrice ? formatCurrency(maxPrice) : 'Max'}
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => { updateURL('minPrice', ''); updateURL('maxPrice', ''); }} />
                </span>
              )}

              {rating && (
                <span className="flex items-center gap-1 px-3 py-1 bg-zinc-100 text-slate-700 text-xs font-bold rounded-lg border border-zinc-200">
                  Rating: {rating}★ & Up
                  <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => updateURL('rating', '')} />
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-red-500 hover:text-red-700 hover:underline transition-colors ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((key) => (
                <CardSkeleton key={key} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="py-24 text-center border border-zinc-200/40 rounded-3xl bg-white shadow-soft p-12 max-w-xl mx-auto flex flex-col items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-zinc-100 flex items-center justify-center text-slate-400 shadow-sm">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-800">No products matched your filters</h3>
                <p className="text-sm text-slate-400 font-bold mt-1 max-w-xs leading-relaxed">
                  Try refining your search keyword, adjusting your price inputs, or selecting another category.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md mt-1"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex justify-end">
          {/* Backdrop click closer */}
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)} />
          
          <div className="relative w-80 bg-white h-full flex flex-col p-6 shadow-2xl justify-between overflow-y-auto animate-slide-left z-50">
            <div className="flex flex-col gap-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200/50">
                <h3 className="font-heading text-sm font-black uppercase text-slate-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-brand-600" />
                  Filter Options
                </h3>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="text-slate-400 hover:text-slate-700 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat, idx) => (
                    <button
                      key={idx}
                      onClick={() => updateURL('category', cat)}
                      className={`text-xs font-semibold py-1.5 px-3.5 rounded-lg border transition-all ${
                        category === cat
                          ? 'bg-brand-600 border-brand-600 text-white font-bold'
                          : 'bg-zinc-50 border-zinc-200 text-slate-500 hover:bg-zinc-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-zinc-200/50" />

              {/* Price Limits */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Price Limits</h4>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => updateURL('minPrice', e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1.5 px-2.5 text-xs font-semibold focus:outline-none focus:border-brand-500/20"
                  />
                  <span className="text-slate-400 text-xs font-bold">—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => updateURL('maxPrice', e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1.5 px-2.5 text-xs font-semibold focus:outline-none focus:border-brand-500/20"
                  />
                </div>
              </div>

              <hr className="border-zinc-200/50" />

              {/* Reviews */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Customer Review</h4>
                <div className="flex flex-col gap-1.5">
                  {[4, 3, 2].map((stars) => (
                    <button
                      key={stars}
                      onClick={() => updateURL('rating', stars)}
                      className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                        rating === String(stars)
                          ? 'bg-zinc-100 border-zinc-300 text-slate-900 font-bold'
                          : 'bg-white border-zinc-150 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center text-amber-400 gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < stars ? 'fill-current' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-bold">& Up</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="flex flex-col gap-2 mt-8">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl text-sm shadow-md"
              >
                Apply Filters
              </button>
              <button
                onClick={handleResetFilters}
                className="w-full bg-zinc-100 text-slate-600 font-bold py-3 rounded-xl text-sm"
              >
                Reset Options
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductListing;
