import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Trophy, Filter, Download, Search } from 'lucide-react';

export default function RankingsPage() {
  const rankings = [
    { position: 1, name: 'Carlos Martínez', category: 'Open', points: 2450, matches: 42, wins: 35, winRate: '83%' },
    { position: 2, name: 'Ana López', category: 'Open', points: 2310, matches: 38, wins: 30, winRate: '79%' },
    { position: 3, name: 'Juan Pérez', category: '1ra', points: 2180, matches: 45, wins: 32, winRate: '71%' },
    { position: 4, name: 'María García', category: '1ra', points: 2050, matches: 40, wins: 28, winRate: '70%' },
    { position: 5, name: 'Pedro Sánchez', category: '2da', points: 1920, matches: 35, wins: 25, winRate: '71%' },
    { position: 6, name: 'Lucía Fernández', category: '2da', points: 1850, matches: 32, wins: 22, winRate: '69%' },
    { position: 7, name: 'Roberto Díaz', category: '3ra', points: 1720, matches: 30, wins: 20, winRate: '67%' },
    { position: 8, name: 'Sofía Martínez', category: '3ra', points: 1650, matches: 28, wins: 18, winRate: '64%' },
  ];

  const categories = ['Open', '1ra', '2da', '3ra', '4ta', '5ta'];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <Trophy className="h-12 w-12" />
              <h1 className="text-4xl font-bold">Rankings Oficiales</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              Sistema de puntuación y clasificación del Circuito Arrecifeño de Pádel.
              Actualizado semanalmente.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Filtros */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Buscar jugador..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Todas las categorías</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat} Categoría</option>
                  ))}
                </select>
                
                <button className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Filter className="h-5 w-5" />
                  Filtrar
                </button>
                
                <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Download className="h-5 w-5" />
                  Exportar
                </button>
              </div>
            </div>
          </div>

          {/* Tabla de Rankings */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">Posición</th>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">Jugador</th>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">Categoría</th>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">Puntos</th>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">Partidos</th>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">Victorias</th>
                    <th className="py-4 px-6 text-left font-semibold text-gray-700">% Victorias</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {rankings.map((player) => (
                    <tr key={player.position} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                          player.position <= 3 ? 'bg-yellow-100' : 'bg-gray-100'
                        }`}>
                          <span className={`font-bold ${
                            player.position === 1 ? 'text-yellow-600' :
                            player.position === 2 ? 'text-gray-500' :
                            player.position === 3 ? 'text-amber-700' :
                            'text-gray-700'
                          }`}>
                            {player.position}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-medium text-gray-800">{player.name}</td>
                      <td className="py-4 px-6">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {player.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-gray-800">{player.points.toLocaleString()}</td>
                      <td className="py-4 px-6 text-gray-600">{player.matches}</td>
                      <td className="py-4 px-6 text-gray-600">{player.wins}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-800">{player.winRate}</span>
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-green-500 rounded-full"
                              style={{ width: player.winRate }}
                            ></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Paginación */}
            <div className="border-t border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="text-gray-600">
                  Mostrando 1-8 de 128 jugadores
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Anterior
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                    1
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    2
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    3
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Siguiente
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Información del sistema de puntos */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Sistema de Puntuación</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Victoria en torneo</h3>
                <p className="text-gray-600">+100 puntos</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Finalista</h3>
                <p className="text-gray-600">+70 puntos</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Semifinalista</h3>
                <p className="text-gray-600">+50 puntos</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
