import React from 'react';

/**
 * Loading skeleton matching our premium ProductCard grid layout.
 */
export const CardSkeleton = () => {
  return (
    <div className="bg-white border border-zinc-200/50 rounded-2xl p-3 shadow-soft flex flex-col justify-between overflow-hidden animate-pulse-soft">
      <div className="aspect-square w-full rounded-xl bg-zinc-200 mb-3" />
      <div className="px-1 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating Skeleton */}
          <div className="w-16 h-3 bg-zinc-200 rounded-lg mb-2" />
          {/* Name Skeleton */}
          <div className="w-full h-4.5 bg-zinc-200 rounded-lg mb-1.5" />
          <div className="w-3/4 h-4.5 bg-zinc-200 rounded-lg mb-4" />
        </div>
        {/* Bottom CTA Block */}
        <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-zinc-100">
          <div>
            <div className="w-8 h-2 bg-zinc-200 rounded mb-1" />
            <div className="w-16 h-4 bg-zinc-200 rounded-lg" />
          </div>
          <div className="w-9 h-9 bg-zinc-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

/**
 * Loading skeleton for the 2-column Product Details page.
 */
export const DetailsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 animate-pulse-soft">
      {/* Left Column: Image Box */}
      <div className="aspect-square w-full rounded-2xl bg-zinc-200 border border-zinc-200/40" />
      
      {/* Right Column: Info Details */}
      <div className="flex flex-col gap-5 pt-3">
        <div>
          <div className="w-24 h-4 bg-zinc-200 rounded-lg mb-3" />
          <div className="w-full h-8 bg-zinc-200 rounded-xl mb-2" />
          <div className="w-2/3 h-8 bg-zinc-200 rounded-xl mb-4" />
          <div className="w-32 h-4 bg-zinc-200 rounded-lg" />
        </div>
        
        <hr className="border-zinc-200/50" />
        
        <div className="w-36 h-8 bg-zinc-200 rounded-xl" />
        
        <hr className="border-zinc-200/50" />
        
        <div className="flex flex-col gap-2.5">
          <div className="w-full h-4 bg-zinc-200 rounded-lg" />
          <div className="w-full h-4 bg-zinc-200 rounded-lg" />
          <div className="w-4/5 h-4 bg-zinc-200 rounded-lg" />
        </div>
        
        <div className="flex gap-4 mt-4">
          <div className="flex-1 h-12 bg-zinc-200 rounded-xl" />
          <div className="w-12 h-12 bg-zinc-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

/**
 * Loading skeleton matching checkout listings and shopping cart list rows.
 */
export const CartSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 animate-pulse-soft">
      {[1, 2, 3].map((key) => (
        <div key={key} className="flex gap-4 p-4 rounded-2xl bg-white border border-zinc-200/40 shadow-soft">
          <div className="w-20 h-20 rounded-xl bg-zinc-200 shrink-0" />
          <div className="flex-1 flex flex-col justify-between py-1">
            <div className="flex flex-col gap-1.5">
              <div className="w-1/2 h-4 bg-zinc-200 rounded-lg" />
              <div className="w-20 h-3 bg-zinc-200 rounded" />
            </div>
            <div className="flex items-center justify-between">
              <div className="w-24 h-6 bg-zinc-200 rounded-lg" />
              <div className="w-16 h-4 bg-zinc-200 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Loading skeleton for dashboards, inventories tables, and metrics boxes.
 */
export const DashboardSkeleton = () => {
  return (
    <div className="flex flex-col gap-6 animate-pulse-soft">
      {/* Metric Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[1, 2, 3].map((key) => (
          <div key={key} className="p-5 rounded-2xl bg-white border border-zinc-200/40 shadow-soft h-28 flex flex-col justify-between" />
        ))}
      </div>
      {/* Table grid block */}
      <div className="h-64 rounded-2xl bg-white border border-zinc-200/40 shadow-soft p-5 flex flex-col gap-3">
        <div className="w-full h-8 bg-zinc-200 rounded-lg" />
        <div className="w-full h-10 bg-zinc-150 rounded-lg" />
        <div className="w-full h-10 bg-zinc-100 rounded-lg" />
        <div className="w-full h-10 bg-zinc-100 rounded-lg" />
      </div>
    </div>
  );
};
