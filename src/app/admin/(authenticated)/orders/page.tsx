import { LiquidGlass } from "@/components/LiquidGlass";
import { Package, Search, Filter, MoreVertical, Eye } from "lucide-react";

const mockOrders = [
  { id: "ORD-2026-001", customer: "María González", date: "11 Jun 2026", total: "$120.50", status: "Procesando" },
  { id: "ORD-2026-002", customer: "Juan Pérez", date: "10 Jun 2026", total: "$45.00", status: "Enviado" },
  { id: "ORD-2026-003", customer: "Ana López", date: "09 Jun 2026", total: "$310.00", status: "Entregado" },
  { id: "ORD-2026-004", customer: "Carlos Ruiz", date: "08 Jun 2026", total: "$89.99", status: "Cancelado" },
];

export default function AdminOrdersPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Pedidos</h1>
          <p className="text-gray-500">Revisa y administra las órdenes de compra</p>
        </div>
      </div>

      <LiquidGlass color="black" blur={12} depth={5} className="w-full rounded-2xl border border-gray-200 dark:border-gray-800">
        <div className="p-6 bg-white/50 dark:bg-[#111]/80 backdrop-blur-xl rounded-2xl w-full">
          
          <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar pedido por ID o cliente..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-sm font-medium">
              <Filter className="w-4 h-4" /> Filtrar
            </button>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="text-xs text-gray-500 uppercase border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 font-medium">ID Pedido</th>
                  <th className="px-6 py-4 font-medium">Cliente</th>
                  <th className="px-6 py-4 font-medium">Fecha</th>
                  <th className="px-6 py-4 font-medium">Estado</th>
                  <th className="px-6 py-4 font-medium">Total</th>
                  <th className="px-6 py-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {mockOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-blue-600 dark:text-blue-400">{order.id}</td>
                    <td className="px-6 py-4">{order.customer}</td>
                    <td className="px-6 py-4 text-gray-500">{order.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                        order.status === 'Procesando' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500' :
                        order.status === 'Enviado' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500' :
                        order.status === 'Entregado' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500' :
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold">{order.total}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors mr-2">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
        </div>
      </LiquidGlass>
    </div>
  );
}
