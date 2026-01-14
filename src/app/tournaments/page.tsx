import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, MapPin, Users, Trophy, Filter, Search } from 'lucide-react';

export default function TournamentsPage() {
  const tournaments = [
    { 
      id: 1, 
      name: 'Torneo Open Verano 2024', 
      date: '15-17 Marzo 2024', 
      location: 'Club Pádel Central',
      category: 'Open',
      registered: 42,
      max: 64,
      prize: '$50,000',
      status: 'inscripciones_abiertas'
    },
    { 
      id: 2, 
      name: 'Copa Invierno 2024', 
      date: '5-7 Abril 2024', 
      location: 'Complejo Deportivo Norte',
      category: '1ra y 2da',
      registered: 28,
      max: 32,
      prize: '$25,000',
      status: 'inscripciones_abiertas'
    },
    { 
      id: 3, 
      name: 'Torneo Mixto Primavera', 
      date: '20-22 Abril 2024', 
      location: 'Pádel Club Oeste',
      category: 'Mixto',
      registered: 36,
      max: 48,
      prize: '$30,000',
      status: 'proximo'
    },
    { 
      id: 4, 
      name: 'Campeonato Elite', 
      date: '10-12 Mayo 2024', 
      location: 'Pádel Premium',
      category: 'Elite',
      registered: 16,
      max: 24,
      prize: '$75,000',
      status: 'inscripciones_cerradas'
    },
    { 
      id: 5, 
      name: 'Torneo 3ra y 4ta', 
      date: '25-26 Mayo 2024', 
      location: 'Complejo Sur',
      category: '3ra/4ta',
      registered: 40,
      max: 48,
      prize: '$15,000',
      status: 'inscripciones_abiertas'
    },
    { 
      id: 6, 
      name: 'Torneo Juvenil', 
      date: '8-9 Junio 2024', 
      location: 'Club Juvenil',
      category: 'Juvenil',
      registered: 24,
      max: 32,
      prize: '$10,000',
      status: 'proximo'
    },
  ];

  const categories = ['Todos', 'Open', '1ra', '2da', '3ra', '4ta', 'Mixto', 'Juvenil', 'Elite'];
  const statuses = ['Todos', 'Inscripciones Abiertas', 'Próximos', 'En Curso', 'Finalizados'];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <Trophy className="h-12 w-12" />
              <h1 className="text-4xl font-bold">Torneos del Circuito</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              Calendario completo de torneos, inscripciones y resultados. 
              Participa en la competencia más importante de la región.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Filtros */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Buscar torneo..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                
                <button className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Filter className="h-5 w-5" />
                  Filtrar Torneos
                </button>
              </div>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-4">
              <button className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Todos
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-gray-200">
                Inscripciones Abiertas
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-gray-200">
                Próximos
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-gray-200">
                En Curso
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-gray-200">
                Finalizados
              </button>
            </div>
          </div>

          {/* Grid de Torneos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tournaments.map((tournament) => (
              <div key={tournament.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                {/* Header del torneo */}
                <div className={`p-6 ${
                  tournament.status === 'inscripciones_abiertas' ? 'bg-gradient-to-r from-green-50 to-emerald-50' :
                  tournament.status === 'proximo' ? 'bg-gradient-to-r from-blue-50 to-indigo-50' :
                  'bg-gradient-to-r from-gray-50 to-slate-50'
                }`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        tournament.status === 'inscripciones_abiertas' 
                          ? 'bg-green-100 text-green-800' 
                          : tournament.status === 'proximo'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {tournament.status === 'inscripciones_abiertas' ? 'Inscripciones Abiertas' : 
                         tournament.status === 'proximo' ? 'Próximo' : 'Inscripciones Cerradas'}
                      </span>
                    </div>
                    <Trophy className="h-6 w-6 text-yellow-500" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{tournament.name}</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-5 w-5" />
                      <span>{tournament.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-5 w-5" />
                      <span className="line-clamp-1">{tournament.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="h-5 w-5" />
                      <span>{tournament.registered}/{tournament.max} equipos</span>
                    </div>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="px-6 pt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Inscripciones</span>
                    <span className="font-semibold">{Math.round((tournament.registered/tournament.max)*100)}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        tournament.status === 'inscripciones_abiertas' ? 'bg-green-500' :
                        tournament.status === 'proximo' ? 'bg-blue-500' : 'bg-gray-400'
                      }`}
                      style={{ width: `${(tournament.registered/tournament.max)*100}%` }}
                    ></div>
                  </div>
                </div>
                
                {/* Info y acciones */}
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <div className="text-sm text-gray-500">Categoría</div>
                      <div className="font-bold text-gray-800">{tournament.category}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Premio</div>
                      <div className="text-lg font-bold text-gray-800">{tournament.prize}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                      tournament.status === 'inscripciones_abiertas'
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-200 text-gray-700 cursor-not-allowed'
                    }`}
                    disabled={tournament.status !== 'inscripciones_abiertas'}>
                      {tournament.status === 'inscripciones_abiertas' ? 'Inscribirse' : 'Cerrado'}
                    </button>
                    <button className="px-6 py-3 border border-gray-300 hover:bg-gray-50 rounded-lg font-medium">
                      Ver Detalles
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Información de inscripción */}
          <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">¿Cómo inscribirse?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
                <h3 className="font-bold text-lg mb-2">Regístrate</h3>
                <p className="text-gray-600">Crea tu cuenta en el sistema</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
                <h3 className="font-bold text-lg mb-2">Selecciona Torneo</h3>
                <p className="text-gray-600">Elige categoría y completa datos</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
                <h3 className="font-bold text-lg mb-2">Paga Inscripción</h3>
                <p className="text-gray-600">Online o en efectivo en el club</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
