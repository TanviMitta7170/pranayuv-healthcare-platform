import React from 'react';
import { Product } from '../types';

interface Props { product: Product; onView: (p: Product) => void }

const fallbackSvg = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="%23eef6fb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="%230b3b5a">Image not available</text></svg>';

const ProductCard: React.FC<Props> = ({ product, onView }) => {
  const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    if (img.src !== fallbackSvg) img.src = fallbackSvg;
  };

  return (
    <article className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group">
      <div className="relative h-52 overflow-hidden bg-slate-50">
        <img
          src={product.imageUrl || fallbackSvg}
          alt={product.name}
          onError={onImgError}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 text-xs font-bold bg-teal-100 text-teal-600 px-3 py-1 rounded-full">
          {product.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 text-sm leading-snug mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 mb-4">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs font-bold text-green-600">In Stock</span>
          <button
            onClick={() => onView(product)}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold rounded-xl transition-all"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;