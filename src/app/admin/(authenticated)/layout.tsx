import { LayoutDashboard, ShoppingBag, Package, Users, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {/* Sidebar based on Dribbble admin layout */}
      <aside className="w-64 bg-white dark:bg-[#111] border-r border-gray-200 dark:border-gray-800 flex flex-col fixed inset-y-0 z-20">
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl mr-2">
            V
          </div>
          <span className="font-bold text-lg">Panel de Administración</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg font-medium">
            <LayoutDashboard className="w-5 h-5" />
            Inicio
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg font-medium transition-colors">
            <ShoppingBag className="w-5 h-5" />
            Pedidos
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg font-medium transition-colors">
            <Package className="w-5 h-5" />
            Productos
          </Link>
          <Link href="/admin/customers" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg font-medium transition-colors">
            <Users className="w-5 h-5" />
            Clientes
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg font-medium transition-colors">
            <Settings className="w-5 h-5" />
            Ajustes
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg font-medium transition-colors">
            <LogOut className="w-5 h-5" />
            Salir a la Tienda
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
