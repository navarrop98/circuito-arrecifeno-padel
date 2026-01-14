import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, Trophy, Users, MapPin, Clock, CheckCircle, XCircle, AlertCircle, Download, Filter } from 'lucide-react';

export default function MyTournamentsPage() {
  const tournaments = [
    {
      id: 1,
      name: 'Torneo Open Verano 2024',
      date: '15-17 Marzo 2024',
      location: 'Club Pádel Central',
      category: 'Open',
      status: 'confirmed',
      partner: 'Juan Pérez',
      payment: 'paid',
      results: '1er Puesto',
      points: '+100'
    },
    {
      id: 2,
      name: 'Copa Invierno 2024',
      date: '5-7 Abril 2024',
      location: 'Complejo Deportivo Norte',
      category: 'Open',
      status: 'registered',
      partner: 'Ana López',
      payment: 'paid',
      results: 'Por jugar',
      points: ''
    },
    {
      id: 3,
      name: 'Torneo Mixto Primavera',
      date: '20-22 Abril 2024',
      location: 'Pádel Club Oeste',
      category: 'Mixto',
      status: 'pending',
      partner: 'María García',
      payment: 'pending',
      results: 'Inscripción pendiente',
      points: ''
    },
    {
      id: 4,
      name: 'Campeonato Elite 2023',
      date: '10-12 Diciembre 2023',
      location: 'Pádel Premium',
      category: 'Elite',
      status: 'completed',
      partner: 'Pedro Sánchez',
      payment: 'paid',
      results: 'Semifinalista',
      points: '+50'
    },
    {
      id: 5,
      name: 'Torneo 3ra Categoría',
      date: '25-26 Mayo 2024',
      location: 'Complejo Sur',
      category: '3ra',
      status: 'cancelled',
      partner: 'Carlos Rodríguez',
      payment: 'refunded',
      results: 'Cancelado',
      points: ''
    },
  ];

  const statusConfig = {
    confirmed: { icon: <CheckCircle className="h-5 w-5 text-green-500" />, label: 'Confirmado', color: 'bg-green-100 text-green-800' },
    registered: { icon: <CheckCircle className="h-5 w-5 text-blue-500" />, label: 'Inscrito', color: 'bg-blue-100 text-blue-800' },
    pending: { icon: <AlertCircle className="h-5 w-5 text-yellow-500" />, label: 'Pendiente', color: 'bg-yellow-100 text-yellow-800' },
    completed: { icon: <CheckCircle className="h-5 w-5 text-gray-500" />, label: 'Completado', color: 'bg-gray-100 text-gray-800' },
    cancelled: { icon: <XCircle className="h-5 w-5 text-red-500" />, label: 'Cancelado', color: 'bg-red-100 text-red-800' },
  };

  const stats = [
    { label: 'Torneos Jugados', value: '8', icon: <Trophy className="h-8 w-8" /> },
    { label: 'Próximos Torneos', value: '2', icon: <Calendar className="h-8 w-8" /> },
    { label: 'Victorias', value: '6', icon: <Users className="h-8 w-8" /> },
    { label: 'Puntos Totales', value: '450', icon: <Clock className="h-8 w-8" /> },
  ];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <Calendar className="h-12 w-12" />
              <h1 className="text-4xl font-bold">Mis Inscripciones</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              Gestiona todas tus inscripciones a torneos, consulta estados de pago y resultados.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                  <div className="text-blue-600">
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-4">
                <button className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">
                  Todos
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full font-medium hover:bg-gray-200">
                  Confirmados
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full font-medium hover:bg-gray-200">
                  Pendientes
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full font-medium hover:bg-gray-200">
                  Completados
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full font-medium hover:bg-gray-200">
                  Cancelados
                </button>
              </div>
              
              <div className="flex gap-4">
                <select className="px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Ordenar por: Más Reciente</option>
                  <option>Ordenar por: Más Antiguo</option>
                  <option>Ordenar por: Estado</option>
                </select>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="h-5 w-5" />
                  Filtrar
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Download className="h-5 w-5" />
                  Exportar
                </button>
              </div>
            </div>
          </div>

          {/* Lista de torneos */}
          <div className="space-y-6">
            {tournaments.map((tournament) => {
              const statusInfo = statusConfig[tournament.status as keyof typeof statusConfig];
              
              return (
                <div key={tournament.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      {/* Información principal */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{tournament.name}</h3>
                            <div className="flex flex-wrap gap-4 text-gray-600">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{tournament.date}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{tournament.location}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                <span>Pareja: {tournament.partner}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {statusInfo.icon}
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
                              {statusInfo.label}
                            </span>
                          </div>
                        </div>
                        
                        {/* Detalles */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Categoría</div>
                            <div className="font-medium text-gray-800">{tournament.category}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Pago</div>
                            <div className={`font-medium ${
                              tournament.payment === 'paid' ? 'text-green-600' :
                              tournament.payment === 'pending' ? 'text-yellow-600' :
                              'text-red-600'
                            }`}>
                              {tournament.payment === 'paid' ? 'Pagado' : 
                               tournament.payment === 'pending' ? 'Pendiente' : 'Reembolsado'}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Resultados</div>
                            <div className="font-medium text-gray-800">{tournament.results}</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Acciones y puntos */}
                      <div className="lg:w-1/4">
                        <div className="space-y-4">
                          {tournament.points && (
                            <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                              <div className="text-2xl font-bold text-green-700 mb-1">{tournament.points}</div>
                              <div className="text-sm text-green-600">puntos ganados</div>
                            </div>
                          )}
                          
                          <div className="flex flex-col gap-2">
                            {tournament.status === 'pending' && (
                              <>
                                <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
                                  Completar Pago
                                </button>
                                <button className="w-full border border-red-300 text-red-600 py-2 rounded-lg font-medium hover:bg-red-50">
                                  Cancelar Inscripción
                                </button>
                              </>
                            )}
                            
                            {tournament.status === 'registered' && (
                              <>
                                <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
                                  Ver Detalles
                                </button>
                                <button className="w-full border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-50">
                                  Descargar Comprobante
                                </button>
                              </>
                            )}
                            
                            {tournament.status === 'completed' && (
                              <button className="w-full border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-50">
                                Ver Estadísticas
                              </button>
                            )}
                            
                            {tournament.status === 'cancelled' && (
                              <button className="w-full border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-50">
                                Ver Detalles
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">¿Listo para el próximo desafío?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Inscríbete en los próximos torneos y sigue sumando puntos en el ranking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg">
                  Ver Torneos Disponibles
                </button>
                <button className="bg-transparent border-2 border-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold text-lg">
                  Buscar Pareja
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
