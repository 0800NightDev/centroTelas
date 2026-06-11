import { LiquidGlass } from "@/components/LiquidGlass";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Ajustes de la Tienda</h1>
          <p className="text-gray-500">Configura los parámetros generales de Vantex E-commerce</p>
        </div>
        <button className="flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black px-4 py-2.5 rounded-xl font-medium hover:opacity-90 transition-opacity">
          <Save className="w-4 h-4" /> Guardar Cambios
        </button>
      </div>

      <LiquidGlass color="black" blur={12} depth={5} className="w-full rounded-2xl border border-gray-200 dark:border-gray-800">
        <div className="p-8 bg-white/50 dark:bg-[#111]/80 backdrop-blur-xl rounded-2xl w-full space-y-8">
          
          <section>
            <h2 className="text-xl font-semibold mb-4">Información General</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nombre de la Tienda</label>
                <input type="text" defaultValue="Distribuidora Vantex C.A." className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Correo de Contacto</label>
                <input type="email" defaultValue="contacto@vantex.com.ve" className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
            </div>
          </section>

          <hr className="border-gray-200 dark:border-gray-800" />

          <section>
            <h2 className="text-xl font-semibold mb-4">Configuración de Pagos (Stripe)</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Stripe Public Key</label>
                <input type="text" placeholder="pk_test_..." className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Stripe Secret Key</label>
                <input type="password" placeholder="sk_test_..." className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm" />
              </div>
            </div>
          </section>

          <hr className="border-gray-200 dark:border-gray-800" />

          <section>
            <h2 className="text-xl font-semibold mb-4">Tarifas de Envío</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Costo Envío Estándar ($)</label>
                <input type="number" defaultValue="5.00" className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Monto Mínimo Envío Gratis ($)</label>
                <input type="number" defaultValue="150.00" className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
            </div>
          </section>

        </div>
      </LiquidGlass>
    </div>
  );
}
