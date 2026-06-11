"use client";

import { LiquidGlass } from "@/components/LiquidGlass";
import { Search, Plus, Edit2, Trash2, X } from "lucide-react";
import initialProductsData from "@/data/products.json";
import { useState } from "react";

export default function AdminProductsPage() {
  const [productsData, setProductsData] = useState(initialProductsData as any[]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: "", type: "Telas", unit: "Metro", price: "", description: ""
  });
  const [isSaving, setIsSaving] = useState(false);

  const filteredProducts = productsData.filter(p => {
    const name = (p.name || "").toString().toLowerCase();
    const type = (p.type || "").toString().toLowerCase();
    const term = searchTerm.toLowerCase();
    return name.includes(term) || type.includes(term);
  });

  const handleOpenEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || "",
      type: product.type || "Telas",
      unit: product.unit || "Metro",
      price: product.price?.toString() || "",
      description: product.description || ""
    });
    setIsModalOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: "", type: "Telas", unit: "Metro", price: "", description: ""
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return;
    
    try {
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        setProductsData(prev => prev.filter(p => p.id !== id));
      } else {
        alert("Error al eliminar");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    const payload = {
      ...formData,
      price: parseFloat(formData.price) || 0
    };

    try {
      let res;
      if (editingProduct) {
        res = await fetch("/api/products", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, id: editingProduct.id })
        });
      } else {
        res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        const { product } = await res.json();
        if (editingProduct) {
          setProductsData(prev => prev.map(p => p.id === product.id ? product : p));
        } else {
          setProductsData(prev => [product, ...prev]);
        }
        setIsModalOpen(false);
      } else {
        alert("Error al guardar");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Catálogo de Productos</h1>
          <p className="text-gray-500">Visualiza el inventario completo de la tienda ({productsData.length} productos)</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black px-4 py-2.5 rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" /> Añadir Producto
        </button>
      </div>

      <LiquidGlass color="black" blur={12} depth={5} className="w-full rounded-2xl border border-gray-200 dark:border-gray-800 relative z-0">
        <div className="p-6 bg-white/50 dark:bg-[#111]/80 backdrop-blur-xl rounded-2xl w-full">
          
          <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar producto por nombre o categoría..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto w-full max-h-[60vh] overflow-y-auto">
            <table className="w-full text-left text-sm whitespace-nowrap relative">
              <thead className="text-xs text-gray-500 uppercase border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white/90 dark:bg-[#111]/90 backdrop-blur-md z-10">
                <tr>
                  <th className="px-6 py-4 font-medium">ID</th>
                  <th className="px-6 py-4 font-medium">Nombre</th>
                  <th className="px-6 py-4 font-medium">Categoría</th>
                  <th className="px-6 py-4 font-medium">Unidad</th>
                  <th className="px-6 py-4 font-medium">Precio</th>
                  <th className="px-6 py-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-500 text-xs">{product.id.substring(0,6)}...</td>
                    <td className="px-6 py-4 font-medium truncate max-w-xs">{product.name}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {product.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{product.unit}</td>
                    <td className="px-6 py-4 font-semibold">${product.price}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleOpenEdit(product)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors mr-2"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
        </div>
      </LiquidGlass>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#111] rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col border border-white/20 dark:border-white/10">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-xl font-bold">{editingProduct ? "Editar Producto" : "Añadir Nuevo Producto"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-black dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 flex flex-col gap-4 overflow-y-auto max-h-[70vh]">
              <div>
                <label className="block text-sm font-medium mb-1">Nombre</label>
                <input 
                  type="text" required
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Categoría</label>
                  <select 
                    value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="Seda">Seda</option>
                    <option value="Encaje">Encaje</option>
                    <option value="Algodón">Algodón</option>
                    <option value="Jean">Jean</option>
                    <option value="Cierres">Cierres</option>
                    <option value="Botones">Botones</option>
                    <option value="Hilos">Hilos</option>
                    <option value="Mercería">Otra Mercería</option>
                    <option value="Telas">Otra Tela</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Unidad</label>
                  <input 
                    type="text" required
                    value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Precio ($)</label>
                <input 
                  type="number" step="0.01" required min="0"
                  value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Descripción</label>
                <textarea 
                  rows={3}
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-colors">
                  Cancelar
                </button>
                <button type="submit" disabled={isSaving} className="px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50">
                  {isSaving ? "Guardando..." : "Guardar Producto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
