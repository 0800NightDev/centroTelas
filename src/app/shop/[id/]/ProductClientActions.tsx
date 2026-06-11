"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Minus, Plus } from "lucide-react";

export function ProductClientActions({ product }: { product: any }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex items-center border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 bg-white dark:bg-[#0a0a0a]">
        <button 
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-12 text-center font-semibold">{quantity}</span>
        <button 
          onClick={() => setQuantity(quantity + 1)}
          className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      
      <button 
        onClick={handleAddToCart}
        className="flex-1 bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
      >
        <ShoppingBag className="w-5 h-5" />
        Añadir al Carrito
      </button>
    </div>
  );
}
