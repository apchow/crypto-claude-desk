import { NextResponse } from "next/server";
import { getCurrentPrice, toBinanceSymbol } from "@/lib/ohlcv";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const symbol = url.searchParams.get("symbol") ?? "BTC";
  if (!toBinanceSymbol(symbol)) {
    return NextResponse.json({ error: "Invalid symbol" }, { status: 400 });
  }
  const price = await getCurrentPrice(symbol);
  return NextResponse.json({ symbol, price });
}
