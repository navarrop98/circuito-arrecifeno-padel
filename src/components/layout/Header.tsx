"use client";

import { ShoppingCart, User, Bell } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import MobileMenu from './mobile/MobileMenu';
import { useCart } from '@/context/CartContext';
import CartSidebar from '@/components/shop/CartSidebar';

export default function Header() {
  const { totalItems, openCart } = useCart();
  const router = useRouter();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <div className="relative h-12 w-12">
                <Image
                  src="/logo.png"
                  alt="Logo Circuito Arrecifeño de Pádel"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">CIRCUITO ARRECIFEÑO</h1>
                <p className="text-sm text-blue-600 font-medium">DE PÁDEL</p>
              </div>
            </a>

            {/* Navegación Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="/" className="font-medium text-gray-700 hover:text-blue-600 border-b-2 border-blue-600 pb-1">Inicio</a>
              <a href="/rankings" className="font-medium text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 pb-1">Rankings</a>
              <a href="/tournaments" className="font-medium text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 pb-1">Torneos</a>
              <a href="/shop" className="font-medium text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 pb-1">Tienda</a>
              <a href="/complexes" className="font-medium text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 pb-1">Complejos</a>
              <a href="/news" className="font-medium text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 pb-1">Noticias</a>
            </nav>

            {/* Iconos de acción */}
            <div className="flex items-center gap-4">
              {/* Notificaciones */}
              <button className="hidden md:block relative p-2 hover:bg-gray-100 rounded-full">
                <Bell className="h-5 w-5 text-gray-700" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  2
                </span>
              </button>
              
              {/* Carrito */}
              <button 
                onClick={openCart}
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ShoppingCart className="h-5 w-5 text-gray-700" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>
              
              {/* Perfil - BOTÓN MODIFICADO */}
              <button 
                onClick={() => router.push('/profile')}
                className="hidden md:block p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Perfil de usuario"
                title="Ir al perfil"
              >
                <User className="h-5 w-5 text-gray-700" />
              </button>
              
              {/* Menú móvil */}
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>
      
      {/* Carrito Sidebar */}
      <CartSidebar />
    </>
  );
}