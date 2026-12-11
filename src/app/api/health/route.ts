import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "acelya-plastik-web",
      brand: "Acelya Outdoor",
    },
    { status: 200 }
  );
}
