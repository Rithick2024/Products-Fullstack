import React from 'react';

interface ProductPaginationProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  setPage: (page: number | ((prev: number) => number)) => void;
}

const ProductPagination: React.FC<ProductPaginationProps> = ({
  page,
  limit,
  total,
  totalPages,
  setPage,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
      <p className="text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-900">{(page - 1) * limit + 1}</span> to{' '}
        <span className="font-semibold text-slate-900">{Math.min(page * limit, total)}</span> of{' '}
        <span className="font-semibold text-slate-900">{total}</span> results
      </p>
      <div className="flex gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage((p: number) => Math.max(1, p - 1))}
          className="px-3 py-1 border border-slate-300 rounded-md text-sm font-medium bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p: number) => Math.min(totalPages, p + 1))}
          className="px-3 py-1 border border-slate-300 rounded-md text-sm font-medium bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductPagination;
