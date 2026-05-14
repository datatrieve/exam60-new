import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { password } = body;

    if (!password) {
      return NextResponse.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }

    // Read password from SiteConfig
    const config = await db.siteConfig.findUnique({
      where: { key: "admin_password" },
    });

    if (!config) {
      return NextResponse.json(
        { error: "Setup not completed" },
        { status: 403 }
      );
    }

    if (password !== config.value) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      token: "admin-session",
    });

    // Set a cookie for session persistence
    response.cookies.set("admin-session", "admin-session", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Error during admin auth:", error);
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    );
  }
}
