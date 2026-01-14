"use client";

import { ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestseller: boolean;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export default function ShopPreview() {
  const { addToCart } = useCart();

  const products: Product[] = [
    {
      id: '1',
      name: 'Pala Bullpadel Vertex 03',
      slug: 'pala-bullpadel-vertex-03',
      price: 299.99,
      comparePrice: 349.99,
      image: 'https://images.unsplash.com/photo-1627226893118-40e0b5b03372?w=400&h=400&fit=crop',
      category: 'Palas de Pádel',
      rating: 4.8,
      reviewCount: 42,
      isNew: true,
      isBestseller: true,
      stockStatus: 'in_stock'
    },
    {
      id: '2',
      name: 'Pelotas Head Padel Pro',
      slug: 'pelotas-head-padel-pro',
      price: 24.99,
      comparePrice: 29.99,
      image: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c70?w=400&h=400&fit=crop',
      category: 'Pelotas',
      rating: 4.5,
      reviewCount: 31,
      isNew: false,
      isBestseller: true,
      stockStatus: 'in_stock'
    },
    {
      id: '3',
      name: 'Zapatillas Asics Gel-Rocket',
      slug: 'zapatillas-asics-gel-rocket',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      category: 'Calzado',
      rating: 4.7,
      reviewCount: 58,
      isNew: true,
      isBestseller: false,
      stockStatus: 'low_stock'
    },
    {
      id: '4',
      name: 'Camiseta Técnica Nike Dri-FIT',
      slug: 'camiseta-nike-dri-fit',
      price: 49.99,
      comparePrice: 59.99,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop',
      category: 'Ropa Deportiva',
      rating: 4.3,
      reviewCount: 27,
      isNew: false,
      isBestseller: false,
      stockStatus: 'in_stock'
    }
  ];

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug
    });
  };

  const quickView = (productId: string) => {
    console.log('Vista rápida:', productId);
  };

  return (
    <div className="bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="group relative bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            {/* Badges */}
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              {product.isNew && (
                <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                  Nuevo
                </span>
              )}
              {product.isBestseller && (
                <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                  Más Vendido
                </span>
              )}
              {product.comparePrice && (
                <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                  -{Math.round((1 - product.price / product.comparePrice) * 100)}%
                </span>
              )}
            </div>

            {/* Quick View Button */}
            <button
              onClick={() => quickView(product.id)}
              className="absolute top-12 right-2 z-10 bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-100"
              title="Vista rápida"
            >
              <Eye className="w-5 h-5 text-gray-600" />
            </button>

            {/* Product Image */}
            <div className="aspect-square overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Product Info */}
            <div className="p-4">
              {/* Category */}
              <p className="text-sm text-gray-500 mb-1">{product.category}</p>
              
              {/* Product Name */}
              <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
                <a href={`/shop/product/${product.slug}`}>{product.name}</a>
              </h3>

              {/* Rating */}
              <div className="flex items-center mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 ml-2">
                  ({product.rating.toFixed(1)})
                </span>
                <span className="text-sm text-gray-400 ml-1">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center mb-4">
                <span className="text-2xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.comparePrice && (
                  <span className="text-lg text-gray-400 line-through ml-2">
                    ${product.comparePrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stockStatus === 'out_of_stock'}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium transition-colors ${
                    product.stockStatus === 'out_of_stock'
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  {product.stockStatus === 'out_of_stock' ? 'Agotado' : 'Añadir al carrito'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Bar */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <div className="text-3xl font-bold text-blue-600">✓ 100%</div>
          <div className="text-gray-600 mt-2">Productos Originales</div>
        </div>
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <div className="text-3xl font-bold text-blue-600">🚚 24/48h</div>
          <div className="text-gray-600 mt-2">Envío Express</div>
        </div>
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <div className="text-3xl font-bold text-blue-600">↩️ 30 días</div>
          <div className="text-gray-600 mt-2">Devolución Gratuita</div>
        </div>
      </div>
    </div>
  );
}
