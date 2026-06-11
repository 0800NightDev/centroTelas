import { LiquidGlass } from "@/components/LiquidGlass";
import { Search, Mail, Phone, MoreVertical } from "lucide-react";

const mockCustomers = [
  { id: "CUST-001", name: "María González", email: "maria.g@example.com", phone: "+58 414-1234567", orders: 12, spent: "$1,450.00" },
  { id: "CUST-002", name: "Juan Pérez", email: "juan.perez@example.com", phone: "+58 424-9876543", orders: 3, spent: "$125.00" },
  { id: "CUST-003", name: "Ana López", email: "alopez@gmail.com", phone: "+58 412-5554433", orders: 8, spent: "$890.50" },
];

export default function AdminCustomersPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Directorio de Clientes</h1>
          <p className="text-gray-500">Administra los usuarios registrados en tu plataforma</p>
        </div>
      </div>

      <LiquidGlass color="black" blur={12} depth={5} className="w-full rounded-2xl border border-gray-200 dark:border-gray-800">
        <div className="p-6 bg-white/50 dark:bg-[#111]/80 backdrop-blur-xl rounded-2xl w-full">
          
          <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar cliente por nombre o correo..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="text-xs text-gray-500 uppercase border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 font-medium">Cliente</th>
                  <th className="px-6 py-4 font-medium">Contacto</th>
                  <th className="px-6 py-4 font-medium">Pedidos</th>
                  <th className="px-6 py-4 font-medium">Total Gastado</th>
                  <th className="px-6 py-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {mockCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900 dark:text-white">{customer.name}</div>
                      <div className="text-xs text-gray-500">{customer.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-1">
                        <Mail className="w-3 h-3" /> {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Phone className="w-3 h-3" /> {customer.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{customer.orders}</td>
                    <td className="px-6 py-4 text-green-600 dark:text-green-400 font-medium">{customer.spent}</td>
                    <td className="px-6 py-4 text-right">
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
