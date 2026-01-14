import { MapPin, Phone, Star } from 'lucide-react';

export default function ComplexesSection() {
  const complexes = [
    { 
      name: 'Club Pádel Central', 
      location: 'Centro', 
      courts: 8,
      rating: 4.8,
      phone: '11 1234-5678',
      featured: true
    },
    { 
      name: 'Pádel Club Norte', 
      location: 'Zona Norte', 
      courts: 6,
      rating: 4.6,
      phone: '11 2345-6789',
      featured: false
    },
    { 
      name: 'Complejo Deportivo Sur', 
      location: 'Zona Sur', 
      courts: 10,
      rating: 4.9,
      phone: '11 3456-7890',
      featured: true
    },
    { 
      name: 'Pádel Oeste', 
      location: 'Zona Oeste', 
      courts: 5,
      rating: 4.5,
      phone: '11 4567-8901',
      featured: false
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {complexes.map((complex, index) => (
        <div 
          key={index} 
          className={`bg-white rounded-xl shadow-md overflow-hidden border ${
            complex.featured ? 'border-2 border-blue-500' : 'border-gray-200'
          }`}
        >
          {complex.featured && (
            <div className="bg-blue-500 text-white text-center py-1 text-sm font-semibold">
              Destacado
            </div>
          )}
          
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{complex.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{complex.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold">{complex.rating}</span>
              </div>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Canchas:</span>
                <span className="font-semibold">{complex.courts}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Teléfono:</span>
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">{complex.phone}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors text-center">
                Reservar
              </button>
              <button className="px-4 border border-gray-300 hover:bg-gray-50 rounded-lg font-medium transition-colors">
                Info
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
