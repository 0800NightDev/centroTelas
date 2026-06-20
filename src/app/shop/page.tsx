"use client";

import { useState } from "react";
import productsData from "@/data/products.json";
import { useCart, Product } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<"Telas" | "Merceria" | "All">("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const { addToCart } = useCart();

  // Helper to categorize types based on the JSON data
  const isTela = (type: string) => ["Seda", "Encaje", "Camisera", "Algodón", "Jean", "Denim Jean"].includes(type);
  const isMerceria = (type: string) => ["Agujas", "Alfileres", "Hilo", "Cierre"].includes(type);

  // Extract available types based on active category
  const availableTypes = Array.from(new Set(productsData
    .filter((p: any) => {
      if (activeCategory === "Telas") return isTela(p.type);
      if (activeCategory === "Merceria") return isMerceria(p.type);
      return true;
    })
    .map((p: any) => p.type)
  ));

  const filteredProducts = productsData.filter((product: any) => {
    let matchesCategory = true;
    if (activeCategory === "Telas") matchesCategory = isTela(product.type);
    else if (activeCategory === "Merceria") matchesCategory = isMerceria(product.type);
    
    let matchesType = true;
    if (selectedType !== "All") matchesType = product.type === selectedType;

    return matchesCategory && matchesType;
  });

  const handleCategoryChange = (cat: "Telas" | "Merceria" | "All") => {
    setActiveCategory(cat);
    setSelectedType("All"); // Reset type filter when changing main category
  };

  return (
    <div className="container mx-auto px-4 py-12 text-white">
      <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary w-max">Catálogo Vantex</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <div className="col-span-1 border-r border-white/10 pr-4">
          <h2 className="font-semibold text-lg mb-4 text-gray-200">Categorías Principales</h2>
          <div className="space-y-4">
            <ul className="space-y-2 text-sm flex flex-col items-start">
              <li className="w-full">
                <button 
                  onClick={() => handleCategoryChange("All")}
                  className={`text-left w-full px-4 py-3 rounded-lg transition-all ${activeCategory === "All" ? "bg-primary text-white font-bold shadow-lg shadow-primary/20" : "hover:bg-white/10 text-gray-400"}`}
                >
                  Todos los Productos
                </button>
              </li>
              <li className="w-full">
                <button 
                  onClick={() => handleCategoryChange("Telas")}
                  className={`text-left w-full px-4 py-3 rounded-lg transition-all ${activeCategory === "Telas" ? "bg-primary text-white font-bold shadow-lg shadow-primary/20" : "hover:bg-white/10 text-gray-400"}`}
                >
                  Telas (Fabrics)
                </button>
              </li>
              <li className="w-full">
                <button 
                  onClick={() => handleCategoryChange("Merceria")}
                  className={`text-left w-full px-4 py-3 rounded-lg transition-all ${activeCategory === "Merceria" ? "bg-primary text-white font-bold shadow-lg shadow-primary/20" : "hover:bg-white/10 text-gray-400"}`}
                >
                  Mercería (Haberdashery)
                </button>
              </li>
            </ul>

            {/* Type Sub-filters */}
            {availableTypes.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/10">
                <h2 className="font-semibold text-lg mb-4 text-gray-200">Filtrar por Tipo</h2>
                <ul className="space-y-2 text-sm flex flex-col items-start">
                  <li className="w-full">
                    <button 
                      onClick={() => setSelectedType("All")}
                      className={`text-left w-full px-4 py-2 rounded-lg transition-all ${selectedType === "All" ? "bg-secondary text-black font-bold shadow-md shadow-secondary/20" : "hover:bg-white/10 text-gray-400"}`}
                    >
                      Cualquier tipo
                    </button>
                  </li>
                  {availableTypes.map((type) => (
                    <li key={type} className="w-full">
                      <button 
                        onClick={() => setSelectedType(type)}
                        className={`text-left w-full px-4 py-2 rounded-lg transition-all ${selectedType === type ? "bg-secondary text-black font-bold shadow-md shadow-secondary/20" : "hover:bg-white/10 text-gray-400"}`}
                      >
                        {type}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product: any) => (
              <div key={product.id} className="border border-white/10 rounded-2xl overflow-hidden hover:shadow-[0_0_20px_rgba(125,57,235,0.2)] transition-all bg-[#111] flex flex-col group">
                <Link href={`/shop/${product.id}`} className="aspect-square bg-black relative shrink-0 block overflow-hidden">
                  <img 
                    src={product.photo || `https://images.unsplash.com/photo-${isTela(product.type) ? '1620799140408-edc6dcb6d633' : '1590736969955-71cc94801759'}?q=80&w=400&auto=format&fit=crop`} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" 
                  />
                  <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm border border-white/10 text-xs px-2 py-1 rounded font-medium text-secondary">
                    {product.type}
                  </div>
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  <Link href={`/shop/${product.id}`} className="font-semibold text-lg line-clamp-1 hover:text-secondary transition-colors text-white">
                    {product.name}
                  </Link>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2 min-h-[40px] mt-1">
                    {product.description || `Alta calidad ${product.type.toLowerCase()}`}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold text-white">${product.price} <span className="text-sm font-normal text-gray-500">/{product.unit}</span></span>
                    <button 
                      onClick={() => addToCart(product as Product)}
                      className="bg-white/10 text-white hover:bg-secondary hover:text-black border border-white/10 px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-1"
                    >
                      <ShoppingBag className="w-4 h-4" /> Añadir
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-500">
                No se encontraron productos con estos filtros.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
