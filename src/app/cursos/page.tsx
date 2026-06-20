import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Cursos() {
  const cursos = [
    {
      id: 1,
      nivel: "Nivel Básico",
      titulo: "Costura Práctica",
      descripcion: "Aprende a usar la máquina de coser, tomar medidas y confeccionar tus primeras prendas desde cero.",
      imagen: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop",
      color: "secondary"
    },
    {
      id: 2,
      nivel: "Todos los niveles",
      titulo: "Arte del Tejido",
      descripcion: "Explora técnicas de crochet y dos agujas para crear accesorios y prendas cálidas con estilo propio.",
      imagen: "https://images.unsplash.com/photo-1605289355680-75fb41239154?q=80&w=800&auto=format&fit=crop",
      color: "white"
    },
    {
      id: 3,
      nivel: "Avanzado",
      titulo: "Diseño y Patronaje",
      descripcion: "Crea tus propios patrones, entiende la anatomía de las prendas y lanza tu primera colección pequeña.",
      imagen: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop",
      color: "primary"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" /> Volver al inicio
      </Link>
      
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary w-max">Cursos y Talleres</h1>
      <p className="text-xl text-gray-400 mb-12 max-w-2xl">Descubre nuestros cursos diseñados para impulsar tu creatividad. Inscríbete ahora y empieza a crear tus propias prendas.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cursos.map((curso) => (
          <div key={curso.id} className="group relative rounded-3xl overflow-hidden bg-[#111] border border-white/10 hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,57,235,0.3)] flex flex-col">
            <div className="relative h-[250px] w-full overflow-hidden">
              <img 
                src={curso.imagen} 
                alt={curso.titulo} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10" />
            </div>
            <div className="flex-1 p-8 flex flex-col justify-between z-20 bg-[#111] -mt-12">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full ${curso.color === 'white' ? 'bg-white/10 text-white' : curso.color === 'primary' ? 'bg-primary/30 text-white' : 'bg-secondary/20 text-secondary'} text-xs font-bold uppercase tracking-wider mb-4`}>
                  {curso.nivel}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3">{curso.titulo}</h3>
                <p className="text-gray-400 text-sm mb-6">{curso.descripcion}</p>
              </div>
              <div className="pt-6 border-t border-white/10">
                <span className="block text-white text-sm font-semibold mb-2">Inscripciones abiertas</span>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Reserva tu cupo vía WhatsApp al <a href="https://wa.me/584242234876" target="_blank" rel="noreferrer" className="text-secondary hover:underline">+58 424 223 48 76</a> o escribe a <a href="mailto:info@vantex.com" className="text-secondary hover:underline">info@vantex.com</a>.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
