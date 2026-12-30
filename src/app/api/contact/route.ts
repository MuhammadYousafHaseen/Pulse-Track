import { NextRequest, NextResponse } from "next/server";

import dbConnect from "@/lib/dbConnect";
import ContactMessage from "@/models/contactMessage.model";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const topic = String(body?.topic ?? "General Support").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in your name, email address, and message.",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please provide a slightly more detailed message (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    await dbConnect();

    const saved = await ContactMessage.create({
      name: name.slice(0, 100),
      email: email.slice(0, 150),
      topic: topic.slice(0, 100),
      message: message.slice(0, 3000),
      status: "new",
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Your message has been received. We will respond within 24–48 business hours.",
        data: { id: saved._id },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact POST error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send message. Please try again later.",
      },
      { status: 500 }
    );
  }
}