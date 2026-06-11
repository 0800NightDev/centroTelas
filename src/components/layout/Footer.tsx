import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-gray-50 dark:bg-[#0a0a0a] py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
              V
            </div>
            <span className="font-bold text-xl">Vantex</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Telas premium, mercería y accesorios para clientes y modistas.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Tienda</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li><Link href="/shop" className="hover:text-blue-600">Telas</Link></li>
            <li><Link href="/shop" className="hover:text-blue-600">Mercería</Link></li>
            <li><Link href="/shop" className="hover:text-blue-600">Accesorios</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Soporte</h4>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <li><Link href="/faq" className="hover:text-blue-600">FAQ</Link></li>
            <li><Link href="/delivery" className="hover:text-blue-600">Coordinación de envíos</Link></li>
            <li><Link href="/legal" className="hover:text-blue-600">Términos legales</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contacto</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>Email: contacto@vantex.com</li>
            <li>Tel: +58 412-1234567</li>
            <li>Caracas, Venezuela</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-black/10 dark:border-white/10 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Vantex. Todos los derechos reservados.
      </div>
    </footer>
  );
}
