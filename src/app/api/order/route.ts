import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, items, category, preset, weight, price } = body;

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("📦 Nouvelle commande reçue :", {
      name,
      email,
      preset,
      category,
      weight,
      price,
      items,
      date: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Votre demande a bien été envoyée ! Nous vous recontacterons dans les 24h.",
        orderId: `CTB-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Une erreur est survenue. Veuillez réessayer.",
      },
      { status: 500 }
    );
  }
}
