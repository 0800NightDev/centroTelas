import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

// Hash for 'admin123'
const ADMIN_HASH = "$2b$10$WYFEuDCN30gh52QCo/bIa.3rGliQLRt/f4z2gh3FQ9onuxlnPqKgO";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();

    if (!password) {
      return NextResponse.json({ error: "Password is required" }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, ADMIN_HASH);

    if (isMatch) {
      // Create a response and set cookie
      const response = NextResponse.json({ success: true });
      response.cookies.set("admin_session", "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 day
      });
      return response;
    } else {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
