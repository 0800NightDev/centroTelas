import { LiquidGlass } from "@/components/LiquidGlass";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center bg-white animate-fade-in-up">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-white via-primary/40 to-secondary/40 animate-gradient-xy"></div>
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-white/50 to-secondary/30 animate-gradient-xy" style={{ animationDirection: "reverse", animationDuration: "20s" }}></div>
        
        <div className="z-10 container mx-auto px-4 relative flex items-center justify-center">
          <LiquidGlass 
            color="black" 
            blur={12} 
            strength={120} 
            depth={20}
            className="rounded-[40px] border border-white/10"
          >
            <div className="p-12 md:p-16 flex flex-col items-center text-center max-w-3xl">
              <div className="relative flex flex-col items-center gap-4 mb-6">
                <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150 z-0"></div>
                <img src="/vantex-logo.png" alt="Vantex Logo" className="relative z-10 h-24 md:h-32 w-auto object-contain drop-shadow-[0_0_25px_rgba(255,255,255,0.8)] brightness-110" />
                <img src="/vantex-name.png" alt="Vantex" className="relative z-10 h-12 md:h-16 w-auto object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] brightness-110" />
              </div>
              <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
                <strong className="font-semibold text-secondary">Tu aliado experto en cada metro.</strong> Descubre los mejores textiles para modistas, diseñadores y entusiastas. Calidad que puedes sentir, diseños que amarás.
              </p>
              <LiquidGlass button color="black" blur={8} className="rounded-full overflow-hidden border border-white/20">
                <Link href="/shop" className="flex items-center gap-2 px-8 py-4 text-white hover:text-secondary transition-colors font-semibold">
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
              <LiquidGlass blur={10} color="black" className="rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-full border border-white/10">
                <div className="p-8 text-center w-full">
                  <h3 className="text-2xl font-bold text-white mb-2">Telas</h3>
                  <Link href="/shop" className="text-secondary hover:text-white transition-colors font-medium inline-flex items-center gap-1">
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
              <LiquidGlass blur={10} color="black" className="rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-full border border-white/10">
                <div className="p-8 text-center w-full">
                  <h3 className="text-2xl font-bold text-white mb-2">Mercería</h3>
                  <Link href="/shop" className="text-secondary hover:text-white transition-colors font-medium inline-flex items-center gap-1">
                    Ver Catálogo <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </LiquidGlass>
            </div>
          </div>

        </div>
      </section>

      {/* Cursos y Talleres Section */}
      <section className="container mx-auto px-4 mt-8 animate-fade-in-up delay-200">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Aprende y Crea</h2>
            <p className="text-gray-400 max-w-xl">Descubre nuestros cursos y talleres diseñados para impulsar tu creatividad, desde nivel principiante hasta experto.</p>
          </div>
          <Link href="/courses" className="text-secondary hover:text-white transition-colors font-medium inline-flex items-center gap-1 mt-4 md:mt-0">
            Ver todos los cursos <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Course 1 */}
          <div className="group relative rounded-3xl overflow-hidden bg-[#111] border border-white/10 hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,57,235,0.3)] h-auto min-h-[460px] flex flex-col">
            <div className="relative h-[200px] w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop" 
                alt="Costura Básica" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10" />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between z-20 bg-[#111] -mt-10">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-wider mb-3">Nivel Básico</span>
                <h3 className="text-2xl font-bold text-white mb-2">Costura Práctica</h3>
                <p className="text-gray-400 text-sm line-clamp-2">Aprende a usar la máquina de coser, tomar medidas y confeccionar tus primeras prendas desde cero.</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
                <span className="text-white text-sm font-semibold">Inscripciones abiertas</span>
                <p className="text-gray-400 text-xs leading-relaxed">Reserva tu cupo vía WhatsApp al <a href="https://wa.me/584242234876" target="_blank" rel="noreferrer" className="text-secondary hover:underline">+58 424 223 48 76</a> o escribe a <a href="mailto:info@vantex.com" className="text-secondary hover:underline">info@vantex.com</a>.</p>
              </div>
            </div>
          </div>

          {/* Course 2 */}
          <div className="group relative rounded-3xl overflow-hidden bg-[#111] border border-white/10 hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,57,235,0.3)] h-auto min-h-[460px] flex flex-col">
            <div className="relative h-[200px] w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1605289355680-75fb41239154?q=80&w=800&auto=format&fit=crop" 
                alt="Tejido a Mano" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10" />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between z-20 bg-[#111] -mt-10">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-3">Todos los niveles</span>
                <h3 className="text-2xl font-bold text-white mb-2">Arte del Tejido</h3>
                <p className="text-gray-400 text-sm line-clamp-2">Explora técnicas de crochet y dos agujas para crear accesorios y prendas cálidas con estilo propio.</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
                <span className="text-white text-sm font-semibold">Inscripciones abiertas</span>
                <p className="text-gray-400 text-xs leading-relaxed">Reserva tu cupo vía WhatsApp al <a href="https://wa.me/584242234876" target="_blank" rel="noreferrer" className="text-secondary hover:underline">+58 424 223 48 76</a> o escribe a <a href="mailto:info@vantex.com" className="text-secondary hover:underline">info@vantex.com</a>.</p>
              </div>
            </div>
          </div>

          {/* Course 3 */}
          <div className="group relative rounded-3xl overflow-hidden bg-[#111] border border-white/10 hover:border-secondary transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,255,51,0.2)] h-auto min-h-[460px] flex flex-col">
            <div className="relative h-[200px] w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop" 
                alt="Diseño de Modas" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10" />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between z-20 bg-[#111] -mt-10">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary/30 text-white text-xs font-bold uppercase tracking-wider mb-3">Avanzado</span>
                <h3 className="text-2xl font-bold text-white mb-2">Diseño y Patronaje</h3>
                <p className="text-gray-400 text-sm line-clamp-2">Crea tus propios patrones, entiende la anatomía de las prendas y lanza tu primera colección pequeña.</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
                <span className="text-white text-sm font-semibold">Inscripciones abiertas</span>
                <p className="text-gray-400 text-xs leading-relaxed">Reserva tu cupo vía WhatsApp al <a href="https://wa.me/584242234876" target="_blank" rel="noreferrer" className="text-secondary hover:underline">+58 424 223 48 76</a> o escribe a <a href="mailto:info@vantex.com" className="text-secondary hover:underline">info@vantex.com</a>.</p>
              </div>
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
             <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/90" />
          </div>
          
          <div className="relative z-10 flex flex-col items-center justify-center p-16 md:p-24 text-center border border-white/10 backdrop-blur-md rounded-[40px] bg-white/5 transition-all duration-500 hover:bg-white/10">
            <div className="text-white max-w-3xl mx-auto mb-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white drop-shadow-md">Ver nuestros productos</h2>
              <p className="text-gray-200 text-lg md:text-2xl font-light leading-relaxed">
                Lino fresco, sedas vibrantes, algodones transpirables y todo lo que necesitas para tu próximo proyecto. Disfruta la mejor calidad textil garantizada.
              </p>
            </div>
            
            <Link 
              href="/shop" 
              className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-secondary text-black px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(198,255,51,0.2)]"
            >
              Ver Catálogo <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
