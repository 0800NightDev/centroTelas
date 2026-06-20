"use client";

import Link from "next/link";
import { ShoppingCart, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md transition-colors">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="relative flex items-center gap-2 group">
          <div className="absolute inset-0 bg-white/30 blur-xl rounded-full scale-[2.0] z-0 opacity-80 group-hover:opacity-100 transition-opacity"></div>
          <img src="/vantex-logo.png" alt="Vantex Logo" className="relative z-10 h-8 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] brightness-110" />
          <img src="/vantex-name.png" alt="Vantex" className="relative z-10 h-5 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] brightness-110" />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-200">
          <Link href="/shop" className="hover:text-secondary transition-colors">Tienda</Link>
          <Link href="/faq" className="hover:text-secondary transition-colors">Preguntas Frecuentes</Link>
          <Link href="/delivery" className="hover:text-secondary transition-colors">Envíos</Link>
          <Link href="/legal" className="hover:text-secondary transition-colors">Legal</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/admin/login" className="hidden md:block text-sm font-medium text-gray-200 hover:text-secondary transition-colors">
            Administración
          </Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-2 hover:bg-white/10 text-white rounded-full transition-colors relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-secondary text-[10px] font-bold text-black flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button className="md:hidden p-2 text-white">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
