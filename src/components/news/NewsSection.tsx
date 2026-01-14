import { Calendar, User, ArrowRight } from 'lucide-react';

export default function NewsSection() {
  const news = [
    { 
      id: 1, 
      title: 'Nuevo ranking mensual publicado', 
      excerpt: 'Carlos Martínez lidera el Open tras ganar el torneo de verano.',
      date: '10 Mar 2024',
      author: 'Admin Circuito',
      category: 'Rankings'
    },
    { 
      id: 2, 
      title: 'Inscripciones abiertas para Copa Invierno', 
      excerpt: 'El torneo más esperado del año ya tiene fechas confirmadas.',
      date: '8 Mar 2024',
      author: 'Organización',
      category: 'Torneos'
    },
    { 
      id: 3, 
      title: 'Nuevo complejo afiliado al circuito', 
      excerpt: 'Pádel Club Norte se une con 6 canchas de última generación.',
      date: '5 Mar 2024',
      author: 'Noticias',
      category: 'Complejos'
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {news.map((item) => (
        <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                {item.category}
              </span>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{item.title}</h3>
            
            <p className="text-gray-600 mb-6 line-clamp-3">{item.excerpt}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">{item.author}</span>
                <span className="text-sm text-gray-500">• {item.date}</span>
              </div>
              
              <button className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium">
                Leer más
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
