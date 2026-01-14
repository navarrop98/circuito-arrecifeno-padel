import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import FeaturedTournaments from '@/components/tournaments/FeaturedTournaments';
import PlayerRankings from '@/components/rankings/PlayerRankings';
import ShopPreview from '@/components/shop/ShopPreview';
import SponsorsSection from '@/components/sponsors/SponsorsSection';
import NewsSection from '@/components/news/NewsSection';
import ComplexesSection from '@/components/complexes/ComplexesSection';

export default function HomePage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen">
        <HeroSection />
        
        <div className="container mx-auto px-4 py-8">
          
          {/* Últimos Resultados */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Últimos Resultados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="font-bold text-lg mb-2">Torneo Open Verano</h3>
                <p className="text-gray-600">Ganadores: Martínez/López</p>
                <p className="text-sm text-gray-500">Final: 6-4, 7-5</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="font-bold text-lg mb-2">Copa Invierno</h3>
                <p className="text-gray-600">Ganadores: García/Rodríguez</p>
                <p className="text-sm text-gray-500">Final: 6-3, 6-7, 10-8</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="font-bold text-lg mb-2">Torneo Mixto</h3>
                <p className="text-gray-600">Ganadores: Sánchez/Fernández</p>
                <p className="text-sm text-gray-500">Final: 6-2, 6-4</p>
              </div>
            </div>
          </section>
          
          {/* Rankings Destacados */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Rankings</h2>
              <a href="/rankings" className="text-blue-600 hover:text-blue-800 font-medium">
                Ver todos →
              </a>
            </div>
            <PlayerRankings />
          </section>
          
          {/* Próximos Torneos */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Próximos Torneos</h2>
              <a href="/tournaments" className="text-blue-600 hover:text-blue-800 font-medium">
                Ver calendario →
              </a>
            </div>
            <FeaturedTournaments />
          </section>
          
          {/* Tienda Online */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Tienda de Pádel</h2>
              <a href="/shop" className="text-blue-600 hover:text-blue-800 font-medium">
                Ir a la tienda →
              </a>
            </div>
            <ShopPreview />
          </section>
          
          {/* Sponsors */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Nuestros Sponsors</h2>
            <SponsorsSection />
          </section>
          
          {/* Complejos */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Complejos Afiliados</h2>
            <ComplexesSection />
          </section>
          
          {/* Noticias */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Últimas Noticias</h2>
              <a href="/news" className="text-blue-600 hover:text-blue-800 font-medium">
                Ver todas →
              </a>
            </div>
            <NewsSection />
          </section>
          
          {/* Ascensos del Año */}
          <section className="mb-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Ascensos del Año</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg">Juan Pérez</h3>
                <p className="text-gray-600">4ta → 3ra Categoría</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg">María Gómez</h3>
                <p className="text-gray-600">3ra → 2da Categoría</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg">Carlos López</h3>
                <p className="text-gray-600">Open → Elite</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg">Ana Rodríguez</h3>
                <p className="text-gray-600">5ta → 4ta Categoría</p>
              </div>
            </div>
          </section>
          
        </div>
      </main>

      <Footer />
    </>
  );
}
