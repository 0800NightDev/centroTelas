"use client";

import { useState } from "react";
import productsData from "@/data/products.json";
import { useCart, Product } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<"Telas" | "Merceria" | "All">("All");
  const { addToCart } = useCart();

  // Helper to categorize types based on the JSON data
  const isTela = (type: string) => ["Seda", "Encaje", "Camisera", "Algodón", "Jean", "Denim Jean"].includes(type);
  const isMerceria = (type: string) => ["Agujas", "Alfileres", "Hilo", "Cierre"].includes(type);

  const filteredProducts = productsData.filter((product: any) => {
    if (activeCategory === "Telas") return isTela(product.type);
    if (activeCategory === "Merceria") return isMerceria(product.type);
    return true; // "All"
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Catálogo Vantex</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <div className="col-span-1">
          <h2 className="font-semibold text-lg mb-4">Categorías</h2>
          <div className="space-y-4">
            <ul className="space-y-2 text-sm flex flex-col items-start">
              <li>
                <button 
                  onClick={() => setActiveCategory("All")}
                  className={`text-left w-full px-4 py-2 rounded-lg transition-colors ${activeCategory === "All" ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-gray-100 dark:hover:bg-white/5"}`}
                >
                  Todos los Productos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveCategory("Telas")}
                  className={`text-left w-full px-4 py-2 rounded-lg transition-colors ${activeCategory === "Telas" ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-gray-100 dark:hover:bg-white/5"}`}
                >
                  Telas (Fabrics)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveCategory("Merceria")}
                  className={`text-left w-full px-4 py-2 rounded-lg transition-colors ${activeCategory === "Merceria" ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-gray-100 dark:hover:bg-white/5"}`}
                >
                  Mercería (Haberdashery)
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Product Grid */}
        <div className="col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product: any) => (
              <div key={product.id} className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow bg-white dark:bg-[#111] flex flex-col group">
                <Link href={`/shop/${product.id}`} className="aspect-square bg-gray-100 dark:bg-gray-800 relative shrink-0 block overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-${isTela(product.type) ? '1620799140408-edc6dcb6d633' : '1590736969955-71cc94801759'}?q=80&w=400&auto=format&fit=crop`} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-2 right-2 bg-white/80 dark:bg-black/80 backdrop-blur-sm text-xs px-2 py-1 rounded font-medium">
                    {product.type}
                  </div>
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  <Link href={`/shop/${product.id}`} className="font-semibold text-lg line-clamp-1 hover:text-blue-600 transition-colors">
                    {product.name}
                  </Link>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px] mt-1">
                    {product.description || `Alta calidad ${product.type.toLowerCase()}`}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold">${product.price} <span className="text-sm font-normal text-gray-500">/{product.unit}</span></span>
                    <button 
                      onClick={() => addToCart(product as Product)}
                      className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full text-sm font-medium hover:opacity-80 transition-opacity flex items-center gap-1"
                    >
                      <ShoppingBag className="w-4 h-4" /> Añadir
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-500">
                No se encontraron productos en esta categoría.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
