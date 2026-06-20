import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] py-12 text-white">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <img src="/vantex-logo.png" alt="Vantex Logo" className="h-8 w-auto object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
            <img src="/vantex-name.png" alt="Vantex" className="h-5 w-auto object-contain" />
          </div>
          <p className="text-gray-400 text-sm">
            Tu aliado experto en cada metro
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Tienda</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/shop" className="hover:text-secondary transition-colors">Telas</Link></li>
            <li><Link href="/shop" className="hover:text-secondary transition-colors">Mercería</Link></li>
            <li><Link href="/shop" className="hover:text-secondary transition-colors">Accesorios</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Soporte</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/faq" className="hover:text-secondary transition-colors">FAQ</Link></li>
            <li><Link href="/delivery" className="hover:text-secondary transition-colors">Coordinación de envíos</Link></li>
            <li><Link href="/legal" className="hover:text-secondary transition-colors">Términos legales</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contacto</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Email: info@vantex.com</li>
            <li>Móvil: +58 424 223 48 76</li>
            <li>Local: +58 212 472 41 39</li>
            <li className="pt-2 leading-relaxed">Local 2-1C, piso 1, Centro Montalban, Calle 40, Montalban II, Distrito Capital.</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Distribuidora Vantex C.A. Todos los derechos reservados.
      </div>
    </footer>
  );
}
