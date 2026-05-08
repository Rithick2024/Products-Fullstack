import React from 'react';
import { Product } from '../types/product';

interface ProductTableProps {
  products: Product[];
  sortBy: string;
  sortOrder: string;
  onSort: (field: string) => void;
  onEdit: (product: Product) => void;
  onDelete: (id?: string) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products,
  sortBy,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
}) => {
  const renderSortIcon = (field: string) => {
    if (sortBy !== field) return <span className="ml-1 text-slate-300">↕</span>;
    return (
      <span className="ml-1 text-blue-600 font-bold">
        {sortOrder === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-600 text-sm">
              <th
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => onSort('product_name')}
              >
                Product Name {renderSortIcon('product_name')}
              </th>
              <th
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => onSort('category_type')}
              >
                Category {renderSortIcon('category_type')}
              </th>
              <th
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => onSort('price')}
              >
                Price {renderSortIcon('price')}
              </th>
              <th
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => onSort('old_price')}
              >
                Old Price {renderSortIcon('old_price')}
              </th>
              <th
                className="px-6 py-4 font-semibold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => onSort('is_active')}
              >
                Status {renderSortIcon('is_active')}
              </th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-slate-50/50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {product.product_name}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {product.category_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-900">
                    ${product.price}
                  </td>
                  <td className="px-6 py-4 text-slate-400 line-through">
                    {product.old_price > 0 ? `$${product.old_price}` : '-'}
                  </td>
                  <td className="px-6 py-4">
                    {product.is_active ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3 text-sm">
                    <button
                      className="font-medium text-blue-600 hover:text-blue-800 transition-colors"
                      onClick={() => onEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="font-medium text-rose-600 hover:text-rose-800 transition-colors"
                      onClick={() => onDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
