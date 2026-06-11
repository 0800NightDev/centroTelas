"use client";

import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { ArrowLeft, Truck, Clock, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express" | "pickup">("standard");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const getShippingCost = () => {
    if (shippingMethod === "express") return 15;
    if (shippingMethod === "pickup") return 0;
    return totalPrice > 150 ? 0 : 5; // Standard is 5, free over 150
  };

  const shippingCost = getShippingCost();
  const finalTotal = totalPrice + shippingCost;

  const handleCheckout = async () => {
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      alert("Por favor, completa todos los campos de información de contacto.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, shippingMethod, shippingCost }),
      });

      const data = await response.json();
      
      if (data.url) {
        // Redirigir al Checkout de Stripe o a la simulación
        window.location.href = data.url;
      } else {
        alert("Error al procesar el pago: " + (data.error || "Desconocido"));
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Tu carrito está vacío</h1>
        <p className="text-gray-500 mb-8">Agrega productos antes de proceder al checkout.</p>
        <Link href="/shop" className="bg-black text-white dark:bg-white dark:text-black px-8 py-3 rounded-xl font-semibold">
          Volver a la Tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <Link href="/shop" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Volver a la Tienda
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Detalles de Envío */}
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold mb-6">Información de Contacto</h2>
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Nombre" 
                value={formData.firstName}
                onChange={e => setFormData({...formData, firstName: e.target.value})}
                className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" 
              />
              <input 
                type="text" 
                placeholder="Apellido" 
                value={formData.lastName}
                onChange={e => setFormData({...formData, lastName: e.target.value})}
                className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" 
              />
              <input 
                type="email" 
                placeholder="Correo Electrónico" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="col-span-2 w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" 
              />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Método de Entrega</h2>
            <div className="space-y-4">
              <label className={`flex items-start p-4 border rounded-2xl cursor-pointer transition-colors ${shippingMethod === "standard" ? "border-blue-600 bg-blue-50 dark:bg-blue-900/10" : "border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5"}`}>
                <input type="radio" name="shipping" value="standard" checked={shippingMethod === "standard"} onChange={() => setShippingMethod("standard")} className="mt-1 mr-4" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold">Envío Estándar</span>
                  </div>
                  <p className="text-sm text-gray-500">3-5 días hábiles. Gratis en compras mayores a $150.</p>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {totalPrice > 150 ? "Gratis" : "$5.00"}
                </span>
              </label>

              <label className={`flex items-start p-4 border rounded-2xl cursor-pointer transition-colors ${shippingMethod === "express" ? "border-purple-600 bg-purple-50 dark:bg-purple-900/10" : "border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5"}`}>
                <input type="radio" name="shipping" value="express" checked={shippingMethod === "express"} onChange={() => setShippingMethod("express")} className="mt-1 mr-4" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <span className="font-semibold">Envío Exprés</span>
                  </div>
                  <p className="text-sm text-gray-500">Entrega al día siguiente. Prioritario.</p>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">$15.00</span>
              </label>

              <label className={`flex items-start p-4 border rounded-2xl cursor-pointer transition-colors ${shippingMethod === "pickup" ? "border-green-600 bg-green-50 dark:bg-green-900/10" : "border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/5"}`}>
                <input type="radio" name="shipping" value="pickup" checked={shippingMethod === "pickup"} onChange={() => setShippingMethod("pickup")} className="mt-1 mr-4" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <span className="font-semibold">Retiro en Tienda</span>
                  </div>
                  <p className="text-sm text-gray-500">Disponible el mismo día en centro principal de Vantex.</p>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">Gratis</span>
              </label>
            </div>
          </section>

          <section className="bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl p-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-green-500" />
              Pago Seguro
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Todos los pagos son procesados de forma segura mediante Stripe. No almacenamos los datos de tu tarjeta. Al hacer clic en "Ir al Pago", serás redirigido a la pasarela segura.
            </p>
            <button 
              onClick={handleCheckout}
              disabled={loading}
              className="w-full py-4 bg-black text-white dark:bg-white dark:text-black rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? "Procesando..." : `Pagar $${finalTotal.toFixed(2)}`}
            </button>
          </section>
        </div>

        {/* Resumen del Pedido */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-6">Resumen del Pedido</h2>
            
            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded-lg flex-shrink-0 overflow-hidden">
                     <img 
                      src={`https://images.unsplash.com/photo-${item.id.length % 2 === 0 ? '1620799140408-edc6dcb6d633' : '1544441893-675973e31985'}?q=80&w=200&auto=format&fit=crop`} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-gray-500">Cantidad: {item.quantity}</p>
                    <p className="font-semibold text-sm mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-800 pt-4 space-y-3 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Costo de Envío</span>
                <span>{shippingCost === 0 ? "Gratis" : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 dark:border-gray-800">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
