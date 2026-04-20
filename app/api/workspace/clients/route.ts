import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const clients = await prisma.client.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(clients);
  } catch (error) {
    console.error("Fetch clients error:", error);
    return NextResponse.json({ error: "Failed to fetch clients" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  console.log("POST /api/workspace/clients - START");
  try {
    const body = await req.json();
    console.log("Request body:", body);
    
    const { name, sport, email, phone, notes, userId } = body;

    if (!name || !userId) {
      console.log("Validation failed - missing name or userId");
      return NextResponse.json({ error: "name and userId are required" }, { status: 400 });
    }

    // Ensure user exists (create if not)
    let user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      console.log("User not found, creating user:", userId);
      user = await prisma.user.create({
        data: {
          id: userId,
          whopId: userId,
        },
      });
    }

    console.log("Creating client with Prisma...");
    console.log("Data:", { name, sport, email, phone, notes, userId });
    
    // Create client in database
    const client = await prisma.client.create({
      data: {
        name,
        sport: sport || "basketball",
        email: email || undefined,
        phone: phone || undefined,
        notes: notes || undefined,
        status: "active",
        userId,
      },
    });

    console.log("Client created successfully:", client.id);
    
    return NextResponse.json({
      id: client.id,
      name: client.name,
      sport: client.sport,
      email: client.email,
      phone: client.phone,
      notes: client.notes,
      status: client.status,
      userId: client.userId,
      createdAt: client.createdAt.toISOString(),
      updatedAt: client.updatedAt.toISOString(),
    });
  } catch (error: any) {
    console.error("=== CREATE CLIENT ERROR ===");
    console.error("Error name:", error?.name);
    console.error("Error message:", error?.message);
    console.error("Error code:", error?.code);
    console.error("Full error:", error);
    return NextResponse.json({ 
      error: "Failed to create client",
      details: error?.message || "Unknown error",
      code: error?.code
    }, { status: 500 });
  }
}
