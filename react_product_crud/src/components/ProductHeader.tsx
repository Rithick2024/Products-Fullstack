import React from 'react';

interface ProductHeaderProps {
  onAddProduct: () => void;
}

const ProductHeader: React.FC<ProductHeaderProps> = ({ onAddProduct }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Products</h1>
        <p className="text-slate-500 mt-1">Manage your inventory and categories</p>
      </div>
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm transition-colors duration-200 ease-in-out focus:ring-4 focus:ring-blue-100"
        onClick={onAddProduct}
      >
        + Add Product
      </button>
    </div>
  );
};

export default ProductHeader;
