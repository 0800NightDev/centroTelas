"use client";

import { useState } from "react";
import { LiquidGlass } from "@/components/LiquidGlass";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      window.location.href = "/admin";
    } else {
      setError("Credenciales inválidas");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 to-black">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop" 
          alt="Admin Background" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="z-10 relative">
        <LiquidGlass color="black" blur={16} strength={80} depth={10} className="rounded-3xl max-w-md w-full mx-4">
          <form onSubmit={handleLogin} className="p-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Portal de Administración</h1>
            <p className="text-gray-400 mb-8 text-sm">Inicia sesión para gestionar Vantex</p>
            
            <input 
              type="password"
              placeholder="Contraseña de Administrador"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors mb-4"
            />

            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

            <LiquidGlass button color="white" blur={4} className="rounded-xl w-full">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-3 text-black font-semibold flex items-center justify-center"
              >
                {loading ? "Autenticando..." : "Entrar"}
              </button>
            </LiquidGlass>
          </form>
        </LiquidGlass>
      </div>
    </div>
  );
}
