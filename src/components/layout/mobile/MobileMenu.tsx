"use client";

import { X, Home, Trophy, Calendar, ShoppingBag, MapPin, Newspaper, User, LogIn } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const menuItems = [
    { label: 'Inicio', icon: <Home className="h-5 w-5" />, path: '/' },
    { label: 'Rankings', icon: <Trophy className="h-5 w-5" />, path: '/rankings' },
    { label: 'Torneos', icon: <Calendar className="h-5 w-5" />, path: '/tournaments' },
    { label: 'Tienda', icon: <ShoppingBag className="h-5 w-5" />, path: '/shop' },
    { label: 'Complejos', icon: <MapPin className="h-5 w-5" />, path: '/complexes' },
    { label: 'Noticias', icon: <Newspaper className="h-5 w-5" />, path: '/news' },
  ];

  const userItems = [
    { label: 'Mi Perfil', icon: <User className="h-5 w-5" />, path: '/profile' },
    { label: 'Mis Inscripciones', icon: <Calendar className="h-5 w-5" />, path: '/my-tournaments' },
    { label: 'Mis Pedidos', icon: <ShoppingBag className="h-5 w-5" />, path: '/my-orders' },
  ];

  const handleNavigation = (path: string) => {
    setIsOpen(false);
    router.push(path);
  };

  return (
    <>
      {/* Botón Hamburguesa */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
        aria-label="Abrir menú"
      >
        <div className="space-y-1">
          <div className="w-6 h-0.5 bg-gray-700"></div>
          <div className="w-6 h-0.5 bg-gray-700"></div>
          <div className="w-6 h-0.5 bg-gray-700"></div>
        </div>
      </button>

      {/* Overlay y Menú */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menú */}
          <div className="fixed inset-y-0 right-0 w-80 bg-white z-50 shadow-2xl md:hidden animate-slideIn">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">CIA</span>
                </div>
                <div>
                  <h2 className="font-bold text-gray-800">CIRCUITO ARRECIFEÑO</h2>
                  <p className="text-xs text-blue-600 font-medium">DE PÁDEL</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Menú Principal */}
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Navegación
              </h3>
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavigation(item.path)}
                    className="flex items-center gap-3 w-full p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="text-gray-500">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Separador */}
            <div className="px-6 py-2">
              <div className="border-t"></div>
            </div>

            {/* Usuario */}
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Mi Cuenta
              </h3>
              <div className="space-y-1">
                {userItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavigation(item.path)}
                    className="flex items-center gap-3 w-full p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="text-gray-500">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Separador */}
            <div className="px-6 py-2">
              <div className="border-t"></div>
            </div>

            {/* Acciones */}
            <div className="p-4 space-y-3">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700">
                Iniciar Sesión
              </button>
              <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50">
                Registrarse
              </button>
            </div>

            {/* Footer del menú */}
            <div className="absolute bottom-0 left-0 right-0 p-6 border-t bg-gray-50">
              <div className="text-center text-sm text-gray-600">
                <p>© {new Date().getFullYear()} Circuito Arrecifeño</p>
                <p className="text-xs mt-1">Versión 1.0.0</p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
