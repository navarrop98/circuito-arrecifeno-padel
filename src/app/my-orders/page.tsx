import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Package, Truck, CheckCircle, Clock, XCircle, DollarSign, Download, Eye } from 'lucide-react';

export default function MyOrdersPage() {
  const orders = [
    {
      id: 'ORD-202403-00123',
      date: '10 Mar 2024',
      items: 3,
      total: 374.97,
      status: 'delivered',
      tracking: 'TRK-789456123',
      deliveryDate: '12 Mar 2024'
    },
    {
      id: 'ORD-202402-00987',
      date: '25 Feb 2024',
      items: 2,
      total: 129.98,
      status: 'shipped',
      tracking: 'TRK-456123789',
      deliveryDate: 'Estimado: 28 Feb 2024'
    },
    {
      id: 'ORD-202402-00564',
      date: '15 Feb 2024',
      items: 1,
      total: 299.99,
      status: 'processing',
      tracking: '',
      deliveryDate: 'En preparación'
    },
    {
      id: 'ORD-202401-00321',
      date: '5 Ene 2024',
      items: 5,
      total: 189.95,
      status: 'cancelled',
      tracking: '',
      deliveryDate: 'Cancelado'
    },
    {
      id: 'ORD-202312-00111',
      date: '20 Dic 2023',
      items: 2,
      total: 74.98,
      status: 'delivered',
      tracking: 'TRK-123789456',
      deliveryDate: '22 Dic 2023'
    },
  ];

  const statusConfig = {
    delivered: { icon: <CheckCircle className="h-5 w-5 text-green-500" />, label: 'Entregado', color: 'bg-green-100 text-green-800' },
    shipped: { icon: <Truck className="h-5 w-5 text-blue-500" />, label: 'Enviado', color: 'bg-blue-100 text-blue-800' },
    processing: { icon: <Package className="h-5 w-5 text-yellow-500" />, label: 'Procesando', color: 'bg-yellow-100 text-yellow-800' },
    cancelled: { icon: <XCircle className="h-5 w-5 text-red-500" />, label: 'Cancelado', color: 'bg-red-100 text-red-800' },
  };

  const orderItems = [
    { name: 'Pala Bullpadel Vertex 03', quantity: 1, price: 299.99, image: 'https://images.unsplash.com/photo-1627226893118-40e0b5b03372?w=100&h=100&fit=crop' },
    { name: 'Pelotas Head Padel Pro x12', quantity: 2, price: 24.99, image: 'https://images.unsplash.com/photo-1587174486073-ae7e6c84b587?w=100&h=100&fit=crop' },
    { name: 'Overgrips Tecnifibre x10', quantity: 3, price: 9.99, image: 'https://images.unsplash.com/photo-1586950012036-b957f2c7cbf3?w=100&h=100&fit=crop' },
  ];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <Package className="h-12 w-12" />
              <h1 className="text-4xl font-bold">Mis Pedidos</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              Revisa el historial de tus compras, estados de envío y gestiona devoluciones.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">5</div>
                  <div className="text-gray-600">Pedidos Totales</div>
                </div>
                <div className="text-blue-600">
                  <Package className="h-8 w-8" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">$889.89</div>
                  <div className="text-gray-600">Total Gastado</div>
                </div>
                <div className="text-green-600">
                  <DollarSign className="h-8 w-8" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">13</div>
                  <div className="text-gray-600">Productos Comprados</div>
                </div>
                <div className="text-purple-600">
                  <CheckCircle className="h-8 w-8" />
                </div>
              </div>
            </div>
          </div>

          {/* Lista de pedidos */}
          <div className="space-y-6">
            {orders.map((order) => {
              const statusInfo = statusConfig[order.status as keyof typeof statusConfig];
              
              return (
                <div key={order.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    {/* Header del pedido */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-4 mb-2">
                          <h3 className="text-xl font-bold text-gray-800">Pedido #{order.id}</h3>
                          <div className="flex items-center gap-2">
                            {statusInfo.icon}
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
                              {statusInfo.label}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-6 text-gray-600">
                          <div>Fecha: {order.date}</div>
                          <div>{order.items} producto{order.items !== 1 ? 's' : ''}</div>
                          <div className="font-bold text-gray-800">${order.total.toFixed(2)}</div>
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                          <Eye className="h-4 w-4" />
                          Ver Detalles
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                          <Download className="h-4 w-4" />
                          Factura
                        </button>
                      </div>
                    </div>
                    
                    {/* Tracking */}
                    {order.tracking && (
                      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Número de Seguimiento</div>
                            <div className="font-medium">{order.tracking}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Fecha de Entrega</div>
                            <div className="font-medium">{order.deliveryDate}</div>
                          </div>
                          <button className="text-blue-600 hover:text-blue-800 font-medium">
                            Rastrear Envío
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {/* Items del pedido (solo para primer pedido como ejemplo) */}
                    {order.id === 'ORD-202403-00123' && (
                      <div className="border-t pt-6">
                        <h4 className="font-bold text-gray-800 mb-4">Productos del Pedido</h4>
                        <div className="space-y-4">
                          {orderItems.map((item, index) => (
                            <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                              <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-white">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <h5 className="font-medium text-gray-800">{item.name}</h5>
                                <div className="text-sm text-gray-600">Cantidad: {item.quantity}</div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</div>
                                <div className="text-sm text-gray-500">${item.price.toFixed(2)} c/u</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Acciones adicionales */}
                    <div className="border-t pt-6">
                      <div className="flex flex-wrap gap-3">
                        {order.status === 'delivered' && (
                          <>
                            <button className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700">
                              Dejar Reseña
                            </button>
                            <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                              Solicitar Devolución
                            </button>
                          </>
                        )}
                        {order.status === 'shipped' && (
                          <button className="px-4 py-2 text-sm border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50">
                            Contactar Soporte
                          </button>
                        )}
                        {order.status === 'cancelled' && (
                          <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                            Ver Razón de Cancelación
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Información de envío y pagos */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Información de Envío</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800">Dirección Principal</div>
                    <div className="text-sm text-gray-600">Av. Siempre Viva 123, Arrecifes</div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    Editar
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800">Método de Pago</div>
                    <div className="text-sm text-gray-600">Tarjeta Visa •••• 1234</div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    Cambiar
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Soporte y Ayuda</h3>
              <div className="space-y-4">
                <button className="w-full text-left p-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <div className="font-medium text-gray-800 mb-1">¿Necesitas ayuda con un pedido?</div>
                  <div className="text-sm text-gray-600">Contacta a nuestro equipo de soporte</div>
                </button>
                <button className="w-full text-left p-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <div className="font-medium text-gray-800 mb-1">Política de Devoluciones</div>
                  <div className="text-sm text-gray-600">30 días para devoluciones gratuitas</div>
                </button>
                <button className="w-full text-left p-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <div className="font-medium text-gray-800 mb-1">Preguntas Frecuentes</div>
                  <div className="text-sm text-gray-600">Encuentra respuestas rápidas</div>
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
