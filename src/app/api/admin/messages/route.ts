import { NextRequest, NextResponse } from "next/server";

import dbConnect from "@/lib/dbConnect";
import ContactMessage from "@/models/contactMessage.model";
import { isAdmin } from "@/lib/isAdmin";

type MessageStatus = "new" | "read" | "replied";

export async function GET(request: NextRequest) {
  try {
    const admin = await isAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const status = request.nextUrl.searchParams.get("status");
    const filter: { status?: MessageStatus } = {};

    if (status === "new" || status === "read" || status === "replied") {
      filter.status = status;
    }

    const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("Admin messages GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}