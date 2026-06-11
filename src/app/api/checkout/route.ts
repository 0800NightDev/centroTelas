import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mock", {
  apiVersion: "2024-04-10" as any,
});

export async function POST(req: Request) {
  try {
    const { items, shippingMethod, shippingCost } = await req.json();

    // Validar si tenemos las llaves configuradas. 
    // Si la llave empieza con 'sk_test_mock' (no configurada), 
    // simularemos el éxito de inmediato.
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === "sk_test_mock") {
      console.log("Stripe mock: Redirigiendo a página de éxito");
      return NextResponse.json({ url: "/checkout/success?mock=true" });
    }

    // Configurar los line_items para Stripe
    const line_items = items.map((item: any) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          images: [`https://images.unsplash.com/photo-${item.id.length % 2 === 0 ? '1620799140408-edc6dcb6d633' : '1544441893-675973e31985'}?q=80&w=200&auto=format&fit=crop`],
        },
        unit_amount: Math.round(item.price * 100), // En centavos
      },
      quantity: item.quantity,
    }));

    // Agregar el costo de envío si aplica
    if (shippingCost > 0) {
      line_items.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: `Envío ${shippingMethod === "express" ? "Exprés" : "Estándar"}`,
          },
          unit_amount: Math.round(shippingCost * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout`,
    });

    return NextResponse.json({ url: session.url });

  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
