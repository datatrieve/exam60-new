import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const config = await db.siteConfig.findUnique({
      where: { key: "setup_complete" },
    });
    return NextResponse.json({
      setupComplete: config?.value === "true",
    });
  } catch {
    return NextResponse.json({ setupComplete: false });
  }
}

export async function POST(request: Request) {
  try {
    // Check if setup is already complete
    const existing = await db.siteConfig.findUnique({
      where: { key: "setup_complete" },
    });

    if (existing?.value === "true") {
      return NextResponse.json(
        { error: "Setup already completed" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { password, siteName, adminEmail } = body;

    // Validate password
    if (!password || typeof password !== "string" || password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Store all config values using upsert for safety
    await db.siteConfig.upsert({
      where: { key: "admin_password" },
      update: { value: password },
      create: { key: "admin_password", value: password },
    });

    await db.siteConfig.upsert({
      where: { key: "site_name" },
      update: { value: siteName || "Mission CS Test Series" },
      create: { key: "site_name", value: siteName || "Mission CS Test Series" },
    });

    await db.siteConfig.upsert({
      where: { key: "admin_email" },
      update: { value: adminEmail || "admin@missioncs.com" },
      create: { key: "admin_email", value: adminEmail || "admin@missioncs.com" },
    });

    await db.siteConfig.upsert({
      where: { key: "setup_complete" },
      update: { value: "true" },
      create: { key: "setup_complete", value: "true" },
    });

    return NextResponse.json({
      success: true,
      message: "Setup completed successfully",
    });
  } catch (error) {
    console.error("Error during setup:", error);
    return NextResponse.json(
      { error: "Setup failed" },
      { status: 500 }
    );
  }
}
