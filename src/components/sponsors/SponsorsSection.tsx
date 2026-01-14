import { Building2, Star } from 'lucide-react';

export default function SponsorsSection() {
  const sponsors = [
    { name: 'Adidas', level: 'Premium', logo: '🏢' },
    { name: 'Head', level: 'Oro', logo: '🎾' },
    { name: 'Bullpadel', level: 'Plata', logo: '🦬' },
    { name: 'Nike', level: 'Bronce', logo: '✓' },
    { name: 'Wilson', level: 'Bronce', logo: 'W' },
    { name: 'Asics', level: 'Plata', logo: '👟' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl">
      <div className="flex items-center justify-center gap-2 mb-8">
        <Building2 className="h-6 w-6 text-blue-600" />
        <h3 className="text-2xl font-bold text-gray-800">Patrocinadores Oficiales</h3>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {sponsors.map((sponsor, index) => (
          <div 
            key={index} 
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center"
          >
            <div className="text-3xl mb-3">{sponsor.logo}</div>
            <h4 className="font-bold text-gray-800 mb-1">{sponsor.name}</h4>
            <div className="flex items-center justify-center gap-1">
              {sponsor.level === 'Premium' && (
                <>
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                </>
              )}
              {sponsor.level === 'Oro' && (
                <>
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                </>
              )}
              {sponsor.level === 'Plata' && (
                <Star className="h-4 w-4 text-gray-400 fill-gray-400" />
              )}
              {sponsor.level === 'Bronce' && (
                <div className="h-4 w-4 bg-amber-700 rounded-full"></div>
              )}
              <span className={`text-sm font-medium ml-1 ${
                sponsor.level === 'Premium' ? 'text-yellow-600' :
                sponsor.level === 'Oro' ? 'text-yellow-700' :
                sponsor.level === 'Plata' ? 'text-gray-600' :
                'text-amber-800'
              }`}>
                {sponsor.level}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
