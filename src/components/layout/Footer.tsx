import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12">
                <Image
                  src="/logo.png"
                  alt="Logo Circuito Arrecifeño de Pádel"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h2 className="text-xl font-bold">CIRCUITO ARRECIFEÑO</h2>
                <p className="text-sm text-blue-400 font-medium">DE PÁDEL</p>
              </div>
            </div>
            <p className="text-gray-400">
              Sistema oficial de gestión del circuito de pádel. Rankings, torneos, tienda y más.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-pink-400">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-300">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="/rankings" className="text-gray-400 hover:text-white">Rankings</a></li>
              <li><a href="/tournaments" className="text-gray-400 hover:text-white">Torneos</a></li>
              <li><a href="/shop" className="text-gray-400 hover:text-white">Tienda Online</a></li>
              <li><a href="/complexes" className="text-gray-400 hover:text-white">Complejos</a></li>
              <li><a href="/news" className="text-gray-400 hover:text-white">Noticias</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Términos y Condiciones</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Política de Privacidad</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Cookies</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Contacto</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-gray-400">info@circuitoarrecifeno.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-gray-400">+54 11 1234-5678</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-gray-400">Arrecifes, Buenos Aires</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Copyright */}
        <div className="text-center text-gray-500">
          <p>© {new Date().getFullYear()} Circuito Arrecifeño de Pádel. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
