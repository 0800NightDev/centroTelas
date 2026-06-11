"use client";

import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, ShoppingBag, Truck } from "lucide-react";
import Link from "next/link";

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-full sm:w-[400px] z-50 animate-slide-left">
        <div className="h-full w-full flex flex-col bg-white/70 dark:bg-black/70 backdrop-blur-2xl border-l border-white/20 dark:border-white/10 shadow-2xl overflow-hidden rounded-l-3xl">
          <div className="p-6 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Tu Carrito
            </h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <ShoppingBag className="w-12 h-12 mb-4 opacity-20" />
                <p>Tu carrito está vacío.</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-100 dark:bg-white/5 rounded-xl flex-shrink-0 overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-${item.id.length % 2 === 0 ? '1620799140408-edc6dcb6d633' : '1544441893-675973e31985'}?q=80&w=200&auto=format&fit=crop`} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-sm line-clamp-1">{item.name}</h3>
                      <p className="text-gray-500 text-xs">{item.type} • ${item.price}/{item.unit}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-gray-100 dark:bg-white/10 rounded-lg overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 hover:underline">
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50">
            <div className="mb-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Envío</span>
                <span>Calculado en Checkout</span>
              </div>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="font-semibold text-lg">Total Estimado</span>
              <span className="text-2xl font-bold">${totalPrice.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => window.location.href = '/checkout'}
              className="w-full py-4 bg-black text-white dark:bg-white dark:text-black rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
              disabled={items.length === 0}
            >
              Proceder al Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
