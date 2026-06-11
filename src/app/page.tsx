import { LiquidGlass } from "@/components/LiquidGlass";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center bg-gray-900 animate-fade-in-up">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1596455607563-ad6193f76b17?q=80&w=2000&auto=format&fit=crop" 
            alt="Fabrics" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        <div className="z-10 container mx-auto px-4 relative flex items-center justify-center">
          <LiquidGlass 
            color="black" 
            blur={12} 
            strength={120} 
            depth={20}
            className="rounded-[40px]"
          >
            <div className="p-12 md:p-16 flex flex-col items-center text-center max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Vanguardia Textil
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
                Descubre los mejores textiles para modistas, diseñadores y entusiastas. Calidad que puedes sentir, diseños que amarás.
              </p>
              <LiquidGlass button color="white" blur={8} className="rounded-full overflow-hidden">
                <Link href="/shop" className="flex items-center gap-2 px-8 py-4 text-black font-semibold">
                  Ver Colección <ArrowRight className="w-5 h-5" />
                </Link>
              </LiquidGlass>
            </div>
          </LiquidGlass>
        </div>
      </section>

      {/* Categories / Advertisement Boxes */}
      <section className="container mx-auto px-4 animate-fade-in-up delay-100">
        <h2 className="text-3xl font-bold mb-12 text-center">Explora Nuestras Categorías</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          <div className="relative h-96 group rounded-3xl overflow-hidden cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop" 
              alt="Fabrics" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <LiquidGlass blur={10} color="white" className="rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-full">
                <div className="p-8 text-center w-full">
                  <h3 className="text-2xl font-bold text-black mb-2">Telas</h3>
                  <Link href="/shop" className="text-blue-600 font-medium inline-flex items-center gap-1">
                    Ver Catálogo <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </LiquidGlass>
            </div>
          </div>

          <div className="relative h-96 group rounded-3xl overflow-hidden cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop" 
              alt="Haberdashery" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <LiquidGlass blur={10} color="white" className="rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-full">
                <div className="p-8 text-center w-full">
                  <h3 className="text-2xl font-bold text-black mb-2">Mercería</h3>
                  <Link href="/shop" className="text-blue-600 font-medium inline-flex items-center gap-1">
                    Ver Catálogo <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </LiquidGlass>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Ad Box */}
      <section className="container mx-auto px-4 mt-8 animate-fade-in-up delay-300">
        <div className="relative rounded-[40px] overflow-hidden shadow-2xl w-full group">
          <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2000&auto=format&fit=crop" 
               alt="Premium fabric background" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
             />
             <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
          </div>
          
          <div className="relative z-10 flex flex-col items-center justify-center p-16 md:p-24 text-center border border-white/20 backdrop-blur-md rounded-[40px] bg-white/5 transition-all duration-500 hover:bg-white/10">
            <div className="text-white max-w-3xl mx-auto mb-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Ver nuestros productos</h2>
              <p className="text-gray-200 text-lg md:text-2xl font-light leading-relaxed">
                Lino fresco, sedas vibrantes, algodones transpirables y todo lo que necesitas para tu próximo proyecto. Disfruta la mejor calidad textil garantizada.
              </p>
            </div>
            
            <Link 
              href="/shop" 
              className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              Ver Catálogo <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
