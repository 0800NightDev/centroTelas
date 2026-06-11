"use client";

import { Suspense, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function SuccessContent() {
  const { clearCart } = useCart();
  const searchParams = useSearchParams();
  const isMock = searchParams.get("mock") === "true";

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-md w-full bg-white dark:bg-[#111] p-10 rounded-3xl border border-gray-200 dark:border-gray-800 text-center shadow-xl">
      <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10" />
      </div>
      <h1 className="text-3xl font-bold mb-4">¡Pedido Confirmado!</h1>
      <p className="text-gray-500 mb-2">
        Tu pago se ha procesado con éxito. Hemos enviado un recibo y los detalles de entrega a tu correo electrónico.
      </p>
      {isMock && (
        <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-500 rounded-xl text-sm mb-6">
          <strong>Modo Simulación:</strong> Las claves de Stripe no estaban configuradas, por lo que el pedido se procesó en modo mock.
        </div>
      )}
      <div className="mt-8">
        <Link href="/shop" className="block w-full py-4 bg-black text-white dark:bg-white dark:text-black rounded-xl font-bold hover:opacity-90 transition-opacity">
          Continuar Comprando
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center container mx-auto px-4 py-20">
      <Suspense fallback={<div>Cargando...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
