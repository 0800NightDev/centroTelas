import { MapPin, Truck, Clock } from "lucide-react";

export default function Delivery() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4 text-center">Coordinación de Entrega</h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Rastrea y gestiona tus envíos directamente desde nuestro centro logístico.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gray-50 dark:bg-[#111] p-8 rounded-3xl text-center border border-gray-200 dark:border-gray-800">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <Truck className="w-8 h-8" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Envío Estándar</h3>
          <p className="text-gray-500 text-sm">3-5 días hábiles a nivel nacional. Gratis en compras mayores a $150.</p>
        </div>
        <div className="bg-gray-50 dark:bg-[#111] p-8 rounded-3xl text-center border border-gray-200 dark:border-gray-800">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock className="w-8 h-8" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Envío Exprés</h3>
          <p className="text-gray-500 text-sm">Entrega al día siguiente disponible para pedidos realizados antes de las 2 PM.</p>
        </div>
        <div className="bg-gray-50 dark:bg-[#111] p-8 rounded-3xl text-center border border-gray-200 dark:border-gray-800">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-8 h-8" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Retiro en Tienda</h3>
          <p className="text-gray-500 text-sm">Retira tus telas directamente en nuestro centro principal en 24 horas.</p>
        </div>
      </div>
    </div>
  );
}
