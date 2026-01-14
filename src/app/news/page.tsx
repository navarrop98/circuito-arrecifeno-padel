import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, User, Tag, ArrowRight, Share2, Bookmark, Eye } from 'lucide-react';

export default function NewsPage() {
  const news = [
    { 
      id: 1, 
      title: 'Carlos Martínez se corona campeón del Torneo Open Verano 2024', 
      excerpt: 'En una emocionante final que se definió en tie-break del tercer set, Martínez se impuso por 6-4, 4-6, 7-6(5) ante Juan Pérez.',
      content: 'El Torneo Open Verano 2024 vivió su jornada culminante con una final que mantuvo en vilo a todos los presentes. Carlos Martínez demostró una vez más por qué es el número 1 del ranking, superando en un épico tie-break a Juan Pérez. El partido duró 2 horas y 45 minutos...',
      date: '10 Marzo 2024',
      author: 'Redacción Circuito',
      category: 'Resultados',
      image: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c70?w=800&h=400&fit=crop',
      views: 1245,
      readTime: '5 min'
    },
    { 
      id: 2, 
      title: 'Inscripciones abiertas para la Copa Invierno 2024', 
      excerpt: 'El torneo más esperado del primer semestre ya tiene fechas confirmadas del 5 al 7 de abril. Premio total: $25,000.',
      content: 'La organización del Circuito Arrecifeño de Pádel anuncia la apertura de inscripciones para la Copa Invierno 2024. El torneo se disputará del 5 al 7 de abril en el Complejo Deportivo Norte...',
      date: '8 Marzo 2024',
      author: 'Organización',
      category: 'Torneos',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=400&fit=crop',
      views: 892,
      readTime: '3 min'
    },
    { 
      id: 3, 
      title: 'Nuevo complejo afiliado: Pádel Club Norte con 6 canchas de última generación', 
      excerpt: 'El establecimiento cuenta con iluminación LED, vestuarios premium y sistema de reservas online.',
      content: 'El Circuito Arrecifeño de Pádel suma un nuevo complejo a su red de establecimientos afiliados. Pádel Club Norte, ubicado en la Zona Norte, ofrece 6 canchas con superficie de césped sintético de última generación...',
      date: '5 Marzo 2024',
      author: 'Noticias',
      category: 'Complejos',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=400&fit=crop',
      views: 567,
      readTime: '4 min'
    },
    { 
      id: 4, 
      title: 'Actualización del sistema de rankings: Nuevos criterios de puntuación', 
      excerpt: 'A partir de abril se implementarán cambios en el cálculo de puntos para torneos de diferentes categorías.',
      content: 'La comisión técnica del Circuito ha aprobado modificaciones en el sistema de puntuación que entrarán en vigencia a partir del 1 de abril. Los cambios buscan hacer más justa la distribución de puntos entre diferentes categorías...',
      date: '3 Marzo 2024',
      author: 'Administración',
      category: 'Rankings',
      image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&h=400&fit=crop',
      views: 432,
      readTime: '6 min'
    },
    { 
      id: 5, 
      title: 'Entrevista exclusiva: Ana López, la revelación del circuito femenino', 
      excerpt: 'La jugadora que pasó de 4ta a 1ra categoría en solo 6 meses nos cuenta sus secretos de entrenamiento.',
      content: 'Ana López se ha convertido en una de las jugadoras más destacadas del circuito femenino. En solo seis meses pasó de 4ta a 1ra categoría, logrando resultados impresionantes. En esta entrevista exclusiva, nos comparte sus rutinas de entrenamiento...',
      date: '1 Marzo 2024',
      author: 'Redacción',
      category: 'Entrevistas',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop',
      views: 321,
      readTime: '8 min'
    },
    { 
      id: 6, 
      title: 'Lanzamiento de la nueva tienda online del circuito', 
      excerpt: 'Ahora puedes adquirir productos oficiales con envío a domicilio en 24/48 horas.',
      content: 'El Circuito Arrecifeño de Pádel lanza su tienda online oficial, donde los jugadores y aficionados podrán adquirir productos de las mejores marcas con descuentos exclusivos para miembros del circuito...',
      date: '28 Febrero 2024',
      author: 'Tienda',
      category: 'Tienda',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
      views: 654,
      readTime: '3 min'
    },
  ];

  const categories = ['Todas', 'Resultados', 'Torneos', 'Complejos', 'Rankings', 'Entrevistas', 'Tienda', 'Eventos'];
  const popularTags = ['Open 2024', 'Copa Invierno', 'Ranking', 'Entrevista', 'Nuevo Complejo', 'Inscripciones', 'Premios', 'Entrenamiento'];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold mb-6">Noticias del Circuito</h1>
              <p className="text-xl text-blue-100">
                Mantente informado sobre los últimos resultados, torneos, novedades y todo lo relacionado con el mundo del pádel en nuestra región.
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Contenido principal */}
            <div className="lg:w-2/3">
              {/* Noticia destacada */}
              <div className="mb-12">
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="h-64 md:h-96 overflow-hidden">
                    <img
                      src={news[0].image}
                      alt={news[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-8">
                    <div className="flex flex-wrap gap-4 mb-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {news[0].category}
                      </span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                        Destacada
                      </span>
                    </div>
                    
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">{news[0].title}</h2>
                    
                    <div className="flex items-center gap-6 text-gray-600 mb-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{news[0].date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{news[0].author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        <span>{news[0].views.toLocaleString()} vistas</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>⏱️ {news[0].readTime} lectura</span>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-700 mb-8">{news[0].excerpt}</p>
                    
                    <div className="flex flex-wrap gap-4">
                      <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                        Leer Noticia Completa
                        <ArrowRight className="h-5 w-5" />
                      </button>
                      <button className="flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50">
                        <Share2 className="h-5 w-5" />
                        Compartir
                      </button>
                      <button className="flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50">
                        <Bookmark className="h-5 w-5" />
                        Guardar
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid de noticias */}
              <div className="mb-12">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800">Últimas Noticias</h2>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Ordenar por: Más Recientes</option>
                    <option>Ordenar por: Más Vistas</option>
                    <option>Ordenar por: Más Comentadas</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {news.slice(1).map((item) => (
                    <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                      <div className="h-48 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            {item.category}
                          </span>
                          <span className="text-sm text-gray-500">{item.date}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{item.title}</h3>
                        
                        <p className="text-gray-600 mb-6 line-clamp-3">{item.excerpt}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{item.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              <span>{item.views.toLocaleString()}</span>
                            </div>
                          </div>
                          
                          <button className="text-blue-600 hover:text-blue-800 font-medium">
                            Leer más →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Paginación */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Anterior
                  </button>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
                    <span className="px-4 py-2">...</span>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">5</button>
                  </div>
                  <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Siguiente
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="space-y-8">
                {/* Categorías */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Categorías</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <a
                        key={category}
                        href="#"
                        className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-700">{category}</span>
                        </div>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {category === 'Todas' ? news.length : Math.floor(Math.random() * 10) + 5}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Tags populares */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Tags Populares</h3>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag) => (
                      <a
                        key={tag}
                        href="#"
                        className="px-3 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-sm transition-colors"
                      >
                        #{tag}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white">
                  <h3 className="text-lg font-bold mb-3">Newsletter</h3>
                  <p className="text-blue-100 mb-4">
                    Recibe las últimas noticias directamente en tu correo.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Tu correo electrónico"
                      className="w-full px-4 py-3 rounded-lg text-gray-800"
                    />
                    <button className="w-full bg-white text-blue-700 py-3 rounded-lg font-medium hover:bg-blue-50">
                      Suscribirse
                    </button>
                  </div>
                </div>

                {/* Noticias más vistas */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Más Vistas</h3>
                  <div className="space-y-4">
                    {news.slice(0, 3).map((item) => (
                      <a key={item.id} href="#" className="flex gap-3 group">
                        <div className="flex-shrink-0 w-16 h-16 overflow-hidden rounded-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800 group-hover:text-blue-600 line-clamp-2">
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                            <Eye className="h-3 w-3" />
                            <span>{item.views.toLocaleString()} vistas</span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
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
