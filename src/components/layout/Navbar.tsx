"use client";

import Link from "next/link";
import { ShoppingCart, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-md dark:bg-black/70 transition-colors">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
            V
          </div>
          <span className="text-xl font-bold tracking-tight">Vantex</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/shop" className="hover:text-blue-600 transition-colors">Tienda</Link>
          <Link href="/faq" className="hover:text-blue-600 transition-colors">Preguntas Frecuentes</Link>
          <Link href="/delivery" className="hover:text-blue-600 transition-colors">Envíos</Link>
          <Link href="/legal" className="hover:text-blue-600 transition-colors">Legal</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/admin/login" className="hidden md:block text-sm font-medium hover:text-blue-600 transition-colors">
            Administración
          </Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button className="md:hidden p-2">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
