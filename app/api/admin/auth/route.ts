import { NextRequest, NextResponse } from "next/server";
import {
  CMS_COOKIE_NAME,
  createSessionToken,
  isCmsAuthenticated,
  verifyPassword,
} from "@/lib/cmsAuth";

export async function GET() {
  return NextResponse.json({ authenticated: isCmsAuthenticated() });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { password?: string };
    const password = body.password || "";

    if (!verifyPassword(password)) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(CMS_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(CMS_COOKIE_NAME);
  return res;
}
