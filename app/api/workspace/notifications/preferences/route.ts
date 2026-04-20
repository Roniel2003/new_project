import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    let preferences = await prisma.notificationPreferences.findUnique({
      where: { userId },
    });

    // Create default preferences if they don't exist
    if (!preferences) {
      preferences = await prisma.notificationPreferences.create({
        data: {
          userId,
          emailEnabled: true,
          smsEnabled: false,
          reminderLeadTime: 24,
        },
      });
    }

    return NextResponse.json(preferences);
  } catch (error) {
    console.error("Fetch notification preferences error:", error);
    return NextResponse.json({ error: "Failed to fetch preferences" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId, email, phone, emailEnabled, smsEnabled, reminderLeadTime } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const preferences = await prisma.notificationPreferences.upsert({
      where: { userId },
      update: {
        email,
        phone,
        emailEnabled,
        smsEnabled,
        reminderLeadTime,
        updatedAt: new Date(),
      },
      create: {
        userId,
        email,
        phone,
        emailEnabled: emailEnabled ?? true,
        smsEnabled: smsEnabled ?? false,
        reminderLeadTime: reminderLeadTime ?? 24,
      },
    });

    return NextResponse.json(preferences);
  } catch (error) {
    console.error("Update notification preferences error:", error);
    return NextResponse.json({ error: "Failed to update preferences" }, { status: 500 });
  }
}
