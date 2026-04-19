import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div 
        className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer"
        onClick={() => onClick(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 
          className="text-base font-semibold text-gray-900 line-clamp-2 mb-4 group-hover:text-indigo-600 transition-colors cursor-pointer"
          onClick={() => onClick(product)}
        >
          {product.name}
        </h3>
        
        <div className="mt-auto">
          <button
            onClick={() => onClick(product)}
            className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-gray-200 text-sm font-medium rounded-full text-gray-700 bg-white hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200"
          >
            View Product
          </button>
        </div>
      </div>
    </motion.div>
  );
};
