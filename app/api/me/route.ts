import { NextResponse } from "next/server";
import { requireWhopUser } from "@/lib/auth";

export async function GET() {
  try {
    const { userId } = await requireWhopUser();
    return NextResponse.json({ ok: true, userId });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
