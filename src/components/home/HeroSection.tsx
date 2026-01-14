import { Play, Trophy, Users, Calendar } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
      
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Texto principal */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Trophy className="h-5 w-5" />
              <span className="font-medium">Circuito Oficial 2024</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Vive la pasión del <span className="text-yellow-300">pádel</span>
            </h1>
            
            <p className="text-xl text-blue-100 max-w-2xl">
              Sistema integral de gestión de torneos, rankings y tienda online. 
              Únete a la comunidad más grande de pádel de la región.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-all">
                <Play className="h-5 w-5" />
                Inscribirse Ahora
              </button>
              <button className="bg-transparent border-2 border-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold text-lg transition-all">
                Ver Torneos
              </button>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Users className="h-8 w-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold">1,250+</div>
                  <div className="text-blue-200">Jugadores Activos</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Trophy className="h-8 w-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold">48</div>
                  <div className="text-blue-200">Torneos Anuales</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Calendar className="h-8 w-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold">12</div>
                  <div className="text-blue-200">Complejos Afiliados</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Play className="h-8 w-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold">5,000+</div>
                  <div className="text-blue-200">Partidos Jugados</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
