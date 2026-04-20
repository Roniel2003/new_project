import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const clientId = searchParams.get("clientId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const where: any = { userId };
    if (clientId) {
      where.clientId = clientId;
    }

    const reminders = await prisma.reminder.findMany({
      where,
      include: {
        client: true,
      },
      orderBy: { dueDate: "asc" },
    });

    return NextResponse.json(reminders);
  } catch (error) {
    console.error("Fetch reminders error:", error);
    return NextResponse.json({ error: "Failed to fetch reminders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { title, description, dueDate, priority, clientId, userId } = await req.json();

    if (!title || !dueDate || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const reminder = await prisma.reminder.create({
      data: {
        title,
        description,
        dueDate: new Date(dueDate),
        priority: priority || "medium",
        clientId,
        userId,
      },
      include: {
        client: true,
      },
    });

    return NextResponse.json(reminder);
  } catch (error) {
    console.error("Create reminder error:", error);
    return NextResponse.json({ error: "Failed to create reminder" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Reminder ID is required" }, { status: 400 });
    }

    const reminder = await prisma.reminder.update({
      where: { id },
      data: {
        status: status || "completed",
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(reminder);
  } catch (error) {
    console.error("Update reminder error:", error);
    return NextResponse.json({ error: "Failed to update reminder" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Reminder ID is required" }, { status: 400 });
    }

    await prisma.reminder.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete reminder error:", error);
    return NextResponse.json({ error: "Failed to delete reminder" }, { status: 500 });
  }
}
