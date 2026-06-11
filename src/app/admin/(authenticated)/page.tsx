import { LiquidGlass } from "@/components/LiquidGlass";
import { TrendingUp, Users, Package, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Resumen</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        
        {/* Stat Cards using Liquid Glass */}
        <div className="relative rounded-2xl overflow-hidden h-40">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-20" />
          <LiquidGlass color="transparent" blur={8} className="w-full h-full">
            <div className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Ingresos Totales</p>
                  <h3 className="text-2xl font-bold">$24,562.00</h3>
                </div>
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center text-sm text-green-600 font-medium">
                <TrendingUp className="w-4 h-4 mr-1" /> +12.5% desde el mes pasado
              </div>
            </div>
          </LiquidGlass>
        </div>

        <div className="relative rounded-2xl overflow-hidden h-40">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 opacity-20" />
          <LiquidGlass color="transparent" blur={8} className="w-full h-full">
            <div className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Pedidos Activos</p>
                  <h3 className="text-2xl font-bold">142</h3>
                </div>
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                  <Package className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center text-sm text-green-600 font-medium">
                <TrendingUp className="w-4 h-4 mr-1" /> +5.2% desde la semana pasada
              </div>
            </div>
          </LiquidGlass>
        </div>

        <div className="relative rounded-2xl overflow-hidden h-40">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 opacity-20" />
          <LiquidGlass color="transparent" blur={8} className="w-full h-full">
            <div className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Clientes Totales</p>
                  <h3 className="text-2xl font-bold">1,245</h3>
                </div>
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-500 font-medium">
                +12 nuevos hoy
              </div>
            </div>
          </LiquidGlass>
        </div>

        <div className="relative rounded-2xl overflow-hidden h-40">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-teal-600 opacity-20" />
          <LiquidGlass color="transparent" blur={8} className="w-full h-full">
            <div className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Tasa de Conversión</p>
                  <h3 className="text-2xl font-bold">3.24%</h3>
                </div>
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center text-sm text-green-600 font-medium">
                <TrendingUp className="w-4 h-4 mr-1" /> +1.1% desde el mes pasado
              </div>
            </div>
          </LiquidGlass>
        </div>

      </div>

      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
        <h2 className="text-xl font-bold mb-6">Pedidos Recientes</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="pb-4 font-semibold text-gray-500 dark:text-gray-400">ID de Pedido</th>
                <th className="pb-4 font-semibold text-gray-500 dark:text-gray-400">Cliente</th>
                <th className="pb-4 font-semibold text-gray-500 dark:text-gray-400">Fecha</th>
                <th className="pb-4 font-semibold text-gray-500 dark:text-gray-400">Monto</th>
                <th className="pb-4 font-semibold text-gray-500 dark:text-gray-400">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {[1, 2, 3, 4].map((i) => (
                <tr key={i}>
                  <td className="py-4 font-medium">#ORD-00{i}</td>
                  <td className="py-4">Cliente Vantex {i}</td>
                  <td className="py-4 text-gray-500">29 May, 2026</td>
                  <td className="py-4 font-medium">${(Math.random() * 200 + 50).toFixed(2)}</td>
                  <td className="py-4">
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold">
                      Completado
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
