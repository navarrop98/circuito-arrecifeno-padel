import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { User, Mail, Phone, MapPin, Calendar, Trophy, Edit, Shield, CreditCard, Bell } from 'lucide-react';

export default function ProfilePage() {
  const userData = {
    name: 'Carlos Martínez',
    email: 'carlos.martinez@email.com',
    phone: '+54 11 1234-5678',
    location: 'Arrecifes, Buenos Aires',
    joinDate: 'Enero 2023',
    ranking: 'Open',
    points: 2450,
    position: 1,
    membership: 'Premium',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
  };

  const stats = [
    { label: 'Partidos Jugados', value: '42', change: '+12%' },
    { label: 'Victorias', value: '35', change: '+8%' },
    { label: 'Porcentaje Victorias', value: '83%', change: '+5%' },
    { label: 'Torneos Jugados', value: '8', change: '+3' },
  ];

  const upcomingTournaments = [
    { id: 1, name: 'Torneo Open Verano', date: '15-17 Mar 2024', status: 'inscrito' },
    { id: 2, name: 'Copa Invierno', date: '5-7 Abr 2024', status: 'inscrito' },
    { id: 3, name: 'Torneo Elite', date: '20-22 Abr 2024', status: 'pendiente' },
  ];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white">
                    <img
                      src={userData.avatar}
                      alt={userData.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full border-2 border-white">
                    <Edit className="h-4 w-4 text-white" />
                  </button>
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{userData.name}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    <Trophy className="h-5 w-5 text-yellow-400" />
                    <span className="text-lg">#{userData.position} Ranking {userData.ranking}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button className="flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-blue-50">
                  <Edit className="h-5 w-5" />
                  Editar Perfil
                </button>
                <button className="flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10">
                  <Shield className="h-5 w-5" />
                  Configuración
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 -mt-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                      Información Personal
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700">{userData.email}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700">{userData.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700">{userData.location}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700">Miembro desde {userData.joinDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                      Membresía
                    </h3>
                    <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-gray-800">{userData.membership}</span>
                        <Trophy className="h-5 w-5 text-yellow-600" />
                      </div>
                      <p className="text-sm text-gray-600">Vence: Dic 2024</p>
                      <button className="w-full mt-3 text-sm bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                        Renovar Membresía
                      </button>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                      Navegación
                    </h3>
                    <nav className="space-y-2">
                      <a href="/profile" className="flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-lg font-medium">
                        <User className="h-5 w-5" />
                        Mi Perfil
                      </a>
                      <a href="/my-tournaments" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                        <Calendar className="h-5 w-5" />
                        Mis Inscripciones
                      </a>
                      <a href="/my-orders" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                        <CreditCard className="h-5 w-5" />
                        Mis Pedidos
                      </a>
                      <a href="/notifications" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                        <Bell className="h-5 w-5" />
                        Notificaciones
                      </a>
                    </nav>
                  </div>
                </div>
              </div>
            </div>

            {/* Contenido principal */}
            <div className="lg:w-3/4">
              {/* Estadísticas */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Mis Estadísticas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                      <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">{stat.label}</span>
                        <span className="text-green-600 text-sm font-medium">{stat.change}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Próximos Torneos */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Próximos Torneos</h2>
                  <a href="/my-tournaments" className="text-blue-600 hover:text-blue-800 font-medium">
                    Ver todos →
                  </a>
                </div>
                
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="py-4 px-6 text-left font-semibold text-gray-700">Torneo</th>
                          <th className="py-4 px-6 text-left font-semibold text-gray-700">Fecha</th>
                          <th className="py-4 px-6 text-left font-semibold text-gray-700">Estado</th>
                          <th className="py-4 px-6 text-left font-semibold text-gray-700">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {upcomingTournaments.map((tournament) => (
                          <tr key={tournament.id} className="hover:bg-gray-50">
                            <td className="py-4 px-6 font-medium text-gray-800">{tournament.name}</td>
                            <td className="py-4 px-6 text-gray-600">{tournament.date}</td>
                            <td className="py-4 px-6">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                tournament.status === 'inscrito'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {tournament.status === 'inscrito' ? 'Inscrito' : 'Pendiente'}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex gap-2">
                                <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                  Ver Detalles
                                </button>
                                {tournament.status === 'pendiente' && (
                                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                                    Pagar
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Actividad Reciente */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Actividad Reciente</h2>
                <div className="space-y-6">
                  {[
                    { action: 'Inscripción confirmada', detail: 'Torneo Open Verano', date: 'Hoy, 10:30 AM' },
                    { action: 'Puntos actualizados', detail: '+100 puntos por victoria', date: 'Ayer, 15:45 PM' },
                    { action: 'Pedido enviado', detail: 'Orden #ORD-202403-00123', date: '5 Mar, 11:20 AM' },
                    { action: 'Ascenso de categoría', detail: '2da → 1ra Categoría', date: '1 Mar, 09:15 AM' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 pb-6 border-b last:border-0 last:pb-0">
                      <div className="p-2 bg-blue-100 rounded-full">
                        <div className="h-8 w-8 bg-blue-600 rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h4 className="font-medium text-gray-800">{activity.action}</h4>
                          <span className="text-sm text-gray-500">{activity.date}</span>
                        </div>
                        <p className="text-gray-600 mt-1">{activity.detail}</p>
                      </div>
                    </div>
                  ))}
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
