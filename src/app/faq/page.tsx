export default function FAQ() {
  const faqs = [
    { q: "¿Ofrecen precios al por mayor para modistas?", a: "Sí, ofrecemos precios especiales por niveles para profesionales registrados y compradores al por mayor. Contacta a nuestro equipo de ventas para más información." },
    { q: "¿Cuánto tarda el envío?", a: "El envío estándar demora de 3 a 5 días hábiles. La entrega exprés al día siguiente está disponible para pedidos realizados antes de las 2 PM." },
    { q: "¿Cuál es su política de devolución para telas cortadas?", a: "Lamentablemente, las telas cortadas a medida no pueden devolverse a menos que estén defectuosas. Por favor pide una muestra si no estás seguro sobre el color o la textura." },
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold mb-12 text-center">Preguntas Frecuentes</h1>
      <div className="space-y-8">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-gray-200 dark:border-gray-800 pb-6">
            <h2 className="text-xl font-semibold mb-3">{faq.q}</h2>
            <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
