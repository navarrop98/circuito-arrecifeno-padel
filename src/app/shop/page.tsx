"use client";

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ShoppingCart, Filter, Search, Star, Package, Truck, Shield } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number;
  image: string;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestseller: boolean;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export default function ShopPage() {
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'Pala Bullpadel Vertex 03 Control 3.22',
      slug: 'pala-bullpadel-vertex-03',
      price: 299.99,
      comparePrice: 349.99,
      image: 'https://images.unsplash.com/photo-1627226893118-40e0b5b03372?w=400&h=400&fit=crop',
      category: 'Palas de Pádel',
      brand: 'Bullpadel',
      rating: 4.8,
      reviewCount: 42,
      isNew: true,
      isBestseller: true,
      stockStatus: 'in_stock'
    },
    {
      id: '2',
      name: 'Pala Adidas Adipower Light 3.2',
      slug: 'pala-adidas-adipower',
      price: 279.99,
      comparePrice: 329.99,
      image: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c70?w=400&h=400&fit=crop',
      category: 'Palas de Pádel',
      brand: 'Adidas',
      rating: 4.6,
      reviewCount: 31,
      isNew: false,
      isBestseller: true,
      stockStatus: 'in_stock'
    },
    {
      id: '3',
      name: 'Pelotas Head Padel Pro x12',
      slug: 'pelotas-head-padel-pro',
      price: 24.99,
      comparePrice: 29.99,
      image: 'https://images.unsplash.com/photo-1587174486073-ae7e6c84b587?w=400&h=400&fit=crop',
      category: 'Pelotas',
      brand: 'Head',
      rating: 4.5,
      reviewCount: 89,
      isNew: false,
      isBestseller: true,
      stockStatus: 'in_stock'
    },
    {
      id: '4',
      name: 'Zapatillas Asics Gel-Rocket 11',
      slug: 'zapatillas-asics-gel-rocket',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      category: 'Calzado',
      brand: 'Asics',
      rating: 4.7,
      reviewCount: 58,
      isNew: true,
      isBestseller: false,
      stockStatus: 'low_stock'
    },
    {
      id: '5',
      name: 'Camiseta Técnica Nike Dri-FIT',
      slug: 'camiseta-nike-dri-fit',
      price: 49.99,
      comparePrice: 59.99,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop',
      category: 'Ropa Deportiva',
      brand: 'Nike',
      rating: 4.3,
      reviewCount: 27,
      isNew: false,
      isBestseller: false,
      stockStatus: 'in_stock'
    },
    {
      id: '6',
      name: 'Overgrips Tecnifibre x50',
      slug: 'overgrips-tecnifibre',
      price: 34.99,
      comparePrice: 39.99,
      image: 'https://images.unsplash.com/photo-1586950012036-b957f2c7cbf3?w=400&h=400&fit=crop',
      category: 'Accesorios',
      brand: 'Tecnifibre',
      rating: 4.4,
      reviewCount: 45,
      isNew: false,
      isBestseller: true,
      stockStatus: 'in_stock'
    },
    {
      id: '7',
      name: 'Mochila Bullpadel Team 2024',
      slug: 'mochila-bullpadel-team',
      price: 89.99,
      comparePrice: 109.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      category: 'Accesorios',
      brand: 'Bullpadel',
      rating: 4.6,
      reviewCount: 33,
      isNew: true,
      isBestseller: false,
      stockStatus: 'in_stock'
    },
    {
      id: '8',
      name: 'Gorra Circuito Arrecifeño',
      slug: 'gorra-circuito',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop',
      category: 'Merchandising',
      brand: 'Circuito',
      rating: 4.9,
      reviewCount: 12,
      isNew: true,
      isBestseller: false,
      stockStatus: 'in_stock'
    },
  ]);

  const categories = [
    { name: 'Palas de Pádel', count: 24 },
    { name: 'Pelotas', count: 12 },
    { name: 'Calzado', count: 18 },
    { name: 'Ropa Deportiva', count: 36 },
    { name: 'Accesorios', count: 42 },
    { name: 'Merchandising', count: 15 },
  ];

  const brands = ['Bullpadel', 'Adidas', 'Head', 'Nike', 'Asics', 'Tecnifibre', 'Wilson', 'Circuito'];
  const priceRanges = ['Menos de $50', '$50 - $100', '$100 - $200', 'Más de $200'];

  const addToCart = (productId: string) => {
    alert(`Producto ${productId} añadido al carrito (simulado)`);
  };

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <ShoppingCart className="h-12 w-12" />
              <h1 className="text-4xl font-bold">Tienda de Pádel</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              Equípate con lo mejor para el juego. Productos oficiales, envío rápido y garantía.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Filtros */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Filtros</h2>
                
                {/* Buscar */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-700 mb-3">Buscar</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Nombre del producto..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                {/* Categorías */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-700 mb-3">Categorías</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category.name} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <div className="flex items-center">
                          <input type="checkbox" className="rounded text-blue-600" />
                          <span className="ml-2 text-gray-600">{category.name}</span>
                        </div>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {category.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Marcas */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-700 mb-3">Marcas</h3>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input type="checkbox" className="rounded text-blue-600" />
                        <span className="ml-2 text-gray-600">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Precio */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-700 mb-3">Rango de Precio</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <label key={range} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input type="radio" name="price" className="text-blue-600" />
                        <span className="ml-2 text-gray-600">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                  <Filter className="h-5 w-5" />
                  Aplicar Filtros
                </button>
              </div>
            </div>

            {/* Contenido principal */}
            <div className="lg:w-3/4">
              {/* Barra superior */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-gray-600">
                    Mostrando <span className="font-bold">{products.length}</span> productos
                  </div>
                  <div className="flex items-center gap-4">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg">
                      <option>Ordenar por: Destacados</option>
                      <option>Precio: Menor a Mayor</option>
                      <option>Precio: Mayor a Menor</option>
                      <option>Mejor Valorados</option>
                      <option>Novedades</option>
                    </select>
                    <div className="flex gap-2">
                      <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Cuadrícula
                      </button>
                      <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Lista
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid de productos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div 
                    key={product.id} 
                    className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-all"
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
                    </div>

                    {/* Imagen */}
                    <div className="aspect-square overflow-hidden bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Info del producto */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm text-gray-500">{product.brand}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-medium">{product.rating}</span>
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 h-12">{product.name}</h3>
                      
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
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => addToCart(product.id)}
                          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                        >
                          <ShoppingCart className="inline h-5 w-5 mr-2" />
                          Añadir
                        </button>
                        <button className="px-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Ver
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Paginación */}
              <div className="mt-12 bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Anterior
                  </button>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
                    <span className="px-4 py-2">...</span>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">8</button>
                  </div>
                  <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Siguiente
                  </button>
                </div>
              </div>

              {/* Beneficios */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <Truck className="h-10 w-10 text-blue-600" />
                    <div>
                      <h3 className="font-bold text-lg">Envío Rápido</h3>
                      <p className="text-gray-600">24-48 horas</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <Shield className="h-10 w-10 text-green-600" />
                    <div>
                      <h3 className="font-bold text-lg">Garantía</h3>
                      <p className="text-gray-600">1 año oficial</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <Package className="h-10 w-10 text-purple-600" />
                    <div>
                      <h3 className="font-bold text-lg">Devolución</h3>
                      <p className="text-gray-600">30 días gratis</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
