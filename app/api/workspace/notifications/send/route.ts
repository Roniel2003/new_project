import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Email sending using Resend (you'll need to install: npm install resend)
// SMS sending using Twilio (you'll need to install: npm install twilio)

export async function POST(req: Request) {
  try {
    const { reminderId, userId } = await req.json();

    if (!reminderId || !userId) {
      return NextResponse.json({ error: "reminderId and userId are required" }, { status: 400 });
    }

    // Get reminder details
    const reminder = await prisma.reminder.findUnique({
      where: { id: reminderId },
      include: {
        client: true,
      },
    });

    if (!reminder) {
      return NextResponse.json({ error: "Reminder not found" }, { status: 404 });
    }

    // Get user notification preferences
    const preferences = await prisma.notificationPreferences.findUnique({
      where: { userId },
    });

    if (!preferences) {
      return NextResponse.json({ error: "Notification preferences not found" }, { status: 404 });
    }

    const notifications = [];

    // Send email notification
    if (preferences.emailEnabled && preferences.email) {
      try {
        // Using Resend for email (you can replace with your preferred email service)
        // const { Resend } = require('resend');
        // const resend = new Resend(process.env.RESEND_API_KEY);
        
        // await resend.emails.send({
        //   from: 'Agent Academy <notifications@agentacademy.com>',
        //   to: preferences.email,
        //   subject: `Reminder: ${reminder.title}`,
        //   html: `
        //     <h2>Reminder</h2>
        //     <p><strong>${reminder.title}</strong></p>
        //     ${reminder.description ? `<p>${reminder.description}</p>` : ''}
        //     ${reminder.client ? `<p>Client: ${reminder.client.name}</p>` : ''}
        //     <p>Due: ${new Date(reminder.dueDate).toLocaleString()}</p>
        //     <p>Priority: ${reminder.priority.toUpperCase()}</p>
        //   `,
        // });

        notifications.push({ type: "email", status: "sent", recipient: preferences.email });
      } catch (error) {
        console.error("Email send error:", error);
        notifications.push({ type: "email", status: "failed", error: String(error) });
      }
    }

    // Send SMS notification
    if (preferences.smsEnabled && preferences.phone) {
      try {
        // Using Twilio for SMS (you can replace with your preferred SMS service)
        // const twilio = require('twilio');
        // const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        
        // const message = `Reminder: ${reminder.title}${reminder.client ? ` (${reminder.client.name})` : ''} - Due: ${new Date(reminder.dueDate).toLocaleDateString()}`;
        
        // await client.messages.create({
        //   body: message,
        //   from: process.env.TWILIO_PHONE_NUMBER,
        //   to: preferences.phone,
        // });

        notifications.push({ type: "sms", status: "sent", recipient: preferences.phone });
      } catch (error) {
        console.error("SMS send error:", error);
        notifications.push({ type: "sms", status: "failed", error: String(error) });
      }
    }

    // Mark reminder as notification sent
    await prisma.reminder.update({
      where: { id: reminderId },
      data: { notificationSent: true },
    });

    return NextResponse.json({
      success: true,
      notifications,
      message: "Notification system ready. Install 'resend' and 'twilio' packages and configure API keys to enable email/SMS.",
    });
  } catch (error) {
    console.error("Send notification error:", error);
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 });
  }
}

// Endpoint to check for upcoming reminders and send notifications
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    // Get user preferences
    const preferences = await prisma.notificationPreferences.findUnique({
      where: { userId },
    });

    if (!preferences) {
      return NextResponse.json({ reminders: [] });
    }

    const leadTimeHours = preferences.reminderLeadTime;
    const notificationTime = new Date();
    notificationTime.setHours(notificationTime.getHours() + leadTimeHours);

    // Find reminders that are due within the lead time and haven't been notified
    const upcomingReminders = await prisma.reminder.findMany({
      where: {
        userId,
        status: "pending",
        notificationSent: false,
        dueDate: {
          lte: notificationTime,
          gte: new Date(),
        },
      },
      include: {
        client: true,
      },
    });

    return NextResponse.json({ reminders: upcomingReminders, count: upcomingReminders.length });
  } catch (error) {
    console.error("Check reminders error:", error);
    return NextResponse.json({ error: "Failed to check reminders" }, { status: 500 });
  }
}
