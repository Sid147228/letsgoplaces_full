import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) { if(process.env.MOCK_MODE==="true") return NextResponse.redirect(new URL("/auth/signin?verified=mock",req.url));
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.redirect(new URL("/auth/signin?error=invalid-token",req.url));
  }

  const record = await prisma.verificationToken.findUnique({
    where: { token },
  });

  if (!record || record.expires < new Date()) {
    return NextResponse.redirect(new URL("/auth/signin?error=expired-token",req.url));
  }

  // Activate user
  await prisma.user.update({
    where: { email: record.identifier },
    data: { emailVerified: new Date() },
  });

  // Delete token
  await prisma.verificationToken.delete({
    where: { token },
  });

  return NextResponse.redirect(new URL("/auth/signin?verified=true",req.url));
}
