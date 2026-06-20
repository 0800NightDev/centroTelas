import productsData from "@/data/products.json";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Ruler, Tag, ShieldCheck, Truck, RefreshCcw } from "lucide-react";
import { ProductClientActions } from "./ProductClientActions";

export async function generateStaticParams() {
  return productsData.map((p) => ({
    id: p.id,
  }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = productsData.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  const isTela = ["Seda", "Encaje", "Camisera", "Algodón", "Jean", "Denim Jean"].includes(product.type);
  const imageUrl = product.photo || `https://images.unsplash.com/photo-${isTela ? '1620799140408-edc6dcb6d633' : '1590736969955-71cc94801759'}?q=80&w=1200&auto=format&fit=crop`;

  // Descripciones inmersivas automáticas basadas en la categoría
  const immersiveDescription = isTela ? (
    <>
      <p className="mb-4">
        Nuestra <strong>{product.type}</strong> de categoría premium es importada directamente de las mejores hilanderías. Con una caída perfecta y una textura inigualable, este tejido es la elección preferida por modistas y diseñadores de alta costura para colecciones exigentes.
      </p>
      <p>
        Ya sea que estés confeccionando un vestido de gala, prendas de uso diario con toques elegantes, o proyectos de sastrería, la calidad de sus fibras garantiza durabilidad, transpirabilidad y un acabado excepcional en cada costura.
      </p>
    </>
  ) : (
    <>
      <p className="mb-4">
        Los insumos de mercería de Vantex, como nuestro(a) <strong>{product.type}</strong>, están fabricados bajo estrictos controles de calidad. Son el complemento indispensable que asegura que tus prendas tengan acabados profesionales y duraderos.
      </p>
      <p>
        Recomendado tanto para talleres industriales como para sastrería artesanal, este artículo ofrece resistencia, precisión y una integración perfecta en todo tipo de proyectos textiles.
      </p>
    </>
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Link href="/shop" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Volver a la Tienda
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Imagen del Producto */}
        <div className="rounded-3xl overflow-hidden bg-gray-100 dark:bg-[#111] aspect-[4/5] relative">
          <img 
            src={imageUrl}
            alt={String(product.name)}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-white/80 dark:bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-sm font-semibold uppercase tracking-wider">
            {product.type}
          </div>
        </div>

        {/* Detalles del Producto */}
        <div className="flex flex-col">
          <div className="mb-6">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">{product.name}</h1>
            <div className="text-3xl font-bold text-gray-900 dark:text-white flex items-end gap-2">
              ${product.price}
              <span className="text-lg font-normal text-gray-500 mb-1">/{product.unit}</span>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            {product.description && <p className="mb-4 text-lg italic border-l-4 border-blue-500 pl-4">{product.description}</p>}
            {immersiveDescription}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl flex items-center gap-3">
              <Ruler className="text-blue-500 w-6 h-6" />
              <div>
                <p className="text-xs text-gray-500">Unidad de Venta</p>
                <p className="font-semibold">{product.unit}</p>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl flex items-center gap-3">
              <Tag className="text-purple-500 w-6 h-6" />
              <div>
                <p className="text-xs text-gray-500">Categoría</p>
                <p className="font-semibold">{isTela ? "Telas" : "Mercería"}</p>
              </div>
            </div>
          </div>

          <hr className="border-gray-200 dark:border-gray-800 mb-8" />

          {/* Acciones de Cliente (Botón Comprar) */}
          <ProductClientActions product={product} />

          {/* Garantías */}
          <div className="mt-8 space-y-4 pt-8 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              Calidad Premium Garantizada
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <Truck className="w-5 h-5 text-blue-500" />
              Envíos Nacionales Rápidos (3-5 Días)
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <RefreshCcw className="w-5 h-5 text-purple-500" />
              Retiro en tienda gratuito
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
