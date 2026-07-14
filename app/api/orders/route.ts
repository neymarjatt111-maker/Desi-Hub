import { NextRequest, NextResponse } from "next/server";

// In-memory store — replace with a real database in production
const orders: unknown[] = [];

export async function GET() {
  return NextResponse.json({ orders, total: orders.length });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { items, customer, shipping, payment, pricing } = body;

    if (!items?.length || !customer?.email || !shipping?.address) {
      return NextResponse.json(
        { error: "Missing required order fields" },
        { status: 400 }
      );
    }

    const order = {
      id: `DH${Date.now().toString().slice(-8)}`,
      items,
      customer,
      shipping,
      payment,
      pricing,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      estimatedDelivery: (() => {
        const d1 = new Date(); d1.setDate(d1.getDate() + 5);
        const d2 = new Date(); d2.setDate(d2.getDate() + 7);
        return `${d1.toLocaleDateString("en-IN", { month: "short", day: "numeric" })} – ${d2.toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`;
      })(),
    };

    orders.push(order);

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
