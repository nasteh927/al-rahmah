import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ExternalLink, ArrowLeft, ShoppingCart } from 'lucide-react';
import { ProductCard } from './ProductCard';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
  onBack: () => void;
  onProductClick: (product: Product) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, relatedProducts, onBack, onProductClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      <button
        onClick={onBack}
        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 mb-8 transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to browsing
      </button>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
        {/* Image gallery */}
        <div className="flex flex-col">
          <div className="w-full aspect-square rounded-3xl overflow-hidden bg-gray-50 shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Product info */}
        <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-10">
            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-indigo-600 border border-transparent rounded-full py-4 px-8 flex items-center justify-center text-lg font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <ShoppingCart className="mr-2 h-6 w-6" />
              Buy on Amazon
              <ExternalLink className="ml-2 h-4 w-4 opacity-70" />
            </a>
            <p className="mt-4 text-center text-sm text-gray-500">
              Redirects to Amazon.com
            </p>
          </div>

          <div className="mt-12 border-t border-gray-100 pt-8">
            <h3 className="text-sm font-medium text-gray-900">Product Details</h3>
            <div className="mt-4 prose prose-sm text-gray-500">
              <p>
                This premium product has been carefully selected for our collection. Click the button above to view more details, current availability, and complete your purchase on Amazon.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div className="mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} onClick={onProductClick} />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};
