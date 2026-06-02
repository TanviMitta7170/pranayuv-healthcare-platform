import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart, Heart } from 'lucide-react';
import { apiService } from '../services/apiService';
import PageLayout from '../components/PageLayout';
import formatINR from '../utils/priceFormatter';
import LoadingSpinner from '../components/LoadingSpinner';

interface Product {
  id: number;
  name: string;
  description: string;
  brand?: string;
  price: number;
  category?: string;
  imageUrl?: string;
  stockQuantity?: number;
  available?: boolean;
  releaseDate?: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError('Product ID not found');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await apiService.getProductById(Number(id));
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <PageLayout title={`Product Details`} gradient="from-blue-50 to-indigo-50">
        <div className="flex justify-center items-center min-h-screen">
          <LoadingSpinner />
        </div>
      </PageLayout>
    );
  }

  if (error || !product) {
    return (
      <PageLayout title="Product Not Found" gradient="from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-4">Product Not Found</h2>
          <p className="text-slate-600 mb-8">{error || 'The product you requested could not be found.'}</p>
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Products
          </button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={product.name} gradient="from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="mb-8 flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-700 font-bold transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl overflow-hidden flex items-center justify-center min-h-96 lg:min-h-full">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1579154204601-01d149d00d00?w=600&h=600&fit=crop';
                }}
              />
            ) : (
              <div className="text-slate-400 text-center">
                <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No image available</p>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between">
            {/* Header */}
            <div>
              {product.brand && (
                <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">
                  {product.brand}
                </p>
              )}
              <h1 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
                {product.name}
              </h1>

              {/* Category Badge */}
              {product.category && (
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                    {product.category}
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="mb-8">
                <p className="text-5xl font-black text-slate-900">
                  {formatINR(product.price)}
                </p>
              </div>

              {/* Stock Status */}
              <div className="mb-8">
                {product.available ? (
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <p className="text-slate-700 font-bold">
                      In Stock ({product.stockQuantity} available)
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <p className="text-slate-700 font-bold">Out of Stock</p>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="mb-12">
                <h2 className="text-lg font-black text-slate-900 mb-4">Description</h2>
                <p className="text-slate-600 leading-relaxed text-base">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              {product.available ? (
                <>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-12 flex items-center justify-center text-slate-600 hover:bg-slate-50 font-bold"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 flex items-center justify-center text-slate-600 hover:bg-slate-50 font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => setIsFavorited(!isFavorited)}
                      className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all font-bold ${
                        isFavorited
                          ? 'bg-red-100 text-red-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600'
                      }`}
                    >
                      <Heart className="w-5 h-5" fill={isFavorited ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </>
              ) : (
                <button
                  disabled
                  className="w-full py-4 bg-slate-300 text-slate-600 font-bold rounded-xl cursor-not-allowed"
                >
                  Out of Stock
                </button>
              )}

              <button className="w-full py-3 border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">
                Ask a Question
              </button>
            </div>

            {/* Additional Info */}
            {product.releaseDate && (
              <div className="mt-8 pt-8 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  <span className="font-bold">Release Date:</span> {new Date(product.releaseDate).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section (Optional) */}
        <div className="mt-20 pt-20 border-t border-slate-200">
          <h2 className="text-3xl font-black text-slate-900 mb-8">You might also like</h2>
          <div className="text-center py-12 bg-slate-50 rounded-3xl">
            <p className="text-slate-600 font-bold">More products coming soon</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ProductDetail;
