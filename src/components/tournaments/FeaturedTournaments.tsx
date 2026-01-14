import { Calendar, MapPin, Users, Award } from 'lucide-react';

export default function FeaturedTournaments() {
  const tournaments = [
    { 
      id: 1, 
      name: 'Torneo Open Verano', 
      date: '15-17 Mar 2024', 
      location: 'Club Pádel Central',
      registered: 42,
      max: 64,
      prize: '$50,000',
      status: 'inscripciones'
    },
    { 
      id: 2, 
      name: 'Copa Invierno', 
      date: '5-7 Abr 2024', 
      location: 'Complejo Deportivo Norte',
      registered: 28,
      max: 32,
      prize: '$25,000',
      status: 'inscripciones'
    },
    { 
      id: 3, 
      name: 'Torneo Mixto Primavera', 
      date: '20-22 Abr 2024', 
      location: 'Pádel Club Oeste',
      registered: 36,
      max: 48,
      prize: '$30,000',
      status: 'próximo'
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {tournaments.map((tournament) => (
        <div key={tournament.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                  tournament.status === 'inscripciones' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {tournament.status === 'inscripciones' ? 'Inscripciones Abiertas' : 'Próximo'}
                </span>
              </div>
              <Award className="h-6 w-6 text-yellow-500" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-3">{tournament.name}</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="h-5 w-5" />
                <span>{tournament.date}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-5 w-5" />
                <span>{tournament.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="h-5 w-5" />
                <span>{tournament.registered}/{tournament.max} equipos</span>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Inscripciones</span>
                <span className="font-semibold">{Math.round((tournament.registered/tournament.max)*100)}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${(tournament.registered/tournament.max)*100}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="text-sm text-gray-500">Premio</div>
                <div className="text-lg font-bold text-gray-800">{tournament.prize}</div>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Inscribirse
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
