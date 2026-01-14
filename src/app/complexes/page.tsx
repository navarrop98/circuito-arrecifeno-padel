import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { MapPin, Phone, Clock, Star, Wifi, Car, Coffee } from 'lucide-react';

export default function ComplexesPage() {
  const complexes = [
    { 
      id: 1,
      name: 'Club Pádel Central', 
      location: 'Av. Central 1234, Arrecifes',
      courts: 8,
      rating: 4.8,
      phone: '11 1234-5678',
      price: '$1,200/h',
      features: ['Iluminación', 'Vestuarios', 'Cafetería', 'WiFi', 'Estacionamiento'],
      image: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c70?w=800&h=400&fit=crop'
    },
    { 
      id: 2,
      name: 'Pádel Club Norte', 
      location: 'Ruta 8 Km 123, Zona Norte',
      courts: 6,
      rating: 4.6,
      phone: '11 2345-6789',
      price: '$1,000/h',
      features: ['Iluminación', 'Vestuarios', 'Estacionamiento'],
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=400&fit=crop'
    },
    { 
      id: 3,
      name: 'Complejo Deportivo Sur', 
      location: 'Calle Sur 567, Zona Sur',
      courts: 10,
      rating: 4.9,
      phone: '11 3456-7890',
      price: '$1,500/h',
      features: ['Iluminación', 'Vestuarios', 'Cafetería', 'WiFi', 'Estacionamiento', 'Clases'],
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=400&fit=crop'
    },
    { 
      id: 4,
      name: 'Pádel Oeste Premium', 
      location: 'Camino Oeste 890, Zona Oeste',
      courts: 5,
      rating: 4.5,
      phone: '11 4567-8901',
      price: '$900/h',
      features: ['Iluminación', 'Vestuarios', 'Estacionamiento'],
      image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&h=400&fit=crop'
    },
    { 
      id: 5,
      name: 'Pádel Park Este', 
      location: 'Parque Este S/N, Zona Este',
      courts: 7,
      rating: 4.7,
      phone: '11 5678-9012',
      price: '$1,100/h',
      features: ['Iluminación', 'Vestuarios', 'Cafetería', 'Estacionamiento'],
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop'
    },
    { 
      id: 6,
      name: 'Complejo Familiar', 
      location: 'Ruta Provincial 24, Km 45',
      courts: 4,
      rating: 4.3,
      phone: '11 6789-0123',
      price: '$800/h',
      features: ['Iluminación', 'Estacionamiento', 'Parque'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop'
    },
  ];

  const features = [
    { icon: <Wifi className="h-5 w-5" />, label: 'WiFi Gratis' },
    { icon: <Car className="h-5 w-5" />, label: 'Estacionamiento' },
    { icon: <Coffee className="h-5 w-5" />, label: 'Cafetería' },
    { icon: <Clock className="h-5 w-5" />, label: '24 Horas' },
  ];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <MapPin className="h-12 w-12" />
              <h1 className="text-4xl font-bold">Complejos Afiliados</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              Descubre los mejores complejos de pádel de la región. 
              Reserva tu cancha en los establecimientos oficiales del circuito.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Features destacados */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">¿Qué ofrecen nuestros complejos?</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
                  <div className="flex justify-center mb-3 text-blue-600">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800">{feature.label}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Mapa y filtros */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filtros */}
              <div className="lg:w-1/3">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Filtrar complejos</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Zona</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option>Todas las zonas</option>
                      <option>Centro</option>
                      <option>Norte</option>
                      <option>Sur</option>
                      <option>Este</option>
                      <option>Oeste</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio por hora</label>
                    <div className="space-y-2">
                      {['Todos', 'Hasta $1,000', '$1,000 - $1,500', 'Más de $1,500'].map((range) => (
                        <label key={range} className="flex items-center">
                          <input type="radio" name="price" className="text-blue-600" />
                          <span className="ml-2 text-gray-600">{range}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Características</label>
                    <div className="space-y-2">
                      {['Iluminación', 'Vestuarios', 'Cafetería', 'WiFi', 'Estacionamiento'].map((feature) => (
                        <label key={feature} className="flex items-center">
                          <input type="checkbox" className="rounded text-blue-600" />
                          <span className="ml-2 text-gray-600">{feature}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
                    Aplicar Filtros
                  </button>
                </div>
              </div>

              {/* Mapa (placeholder) */}
              <div className="lg:w-2/3">
                <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Mapa interactivo de complejos</p>
                    <p className="text-sm text-gray-500">(Integración con Google Maps)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lista de complejos */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Complejos Disponibles</h2>
              <div className="text-gray-600">
                {complexes.length} complejos encontrados
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {complexes.map((complex) => (
                <div key={complex.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                  {/* Imagen */}
                  <div className="h-48 overflow-hidden">
                    <img
                      src={complex.image}
                      alt={complex.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{complex.name}</h3>
                        <div className="flex items-center gap-1 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{complex.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold">{complex.rating}</span>
                      </div>
                    </div>
                    
                    {/* Información */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <span className="font-bold text-blue-600">{complex.courts}</span>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Canchas</div>
                          <div className="font-medium">Disponibles</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <Phone className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Teléfono</div>
                          <div className="font-medium">{complex.phone}</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Precio y características */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-3">
                        <div className="text-lg font-bold text-gray-800">{complex.price}</div>
                        <div className="text-sm text-gray-600">por hora</div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {complex.features.map((feature, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Botones */}
                    <div className="flex gap-3">
                      <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700">
                        Reservar Cancha
                      </button>
                      <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Ver Más
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Reserva */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">¿Eres dueño de un complejo?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Únete a nuestra red de complejos afiliados y aumenta la visibilidad de tu establecimiento.
              </p>
              <button className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg">
                Solicitar Afiliación
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
