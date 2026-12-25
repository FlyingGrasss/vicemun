import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Called daily by Vercel Cron so the free Supabase project is not paused.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    console.error("Keepalive database check failed");
    return NextResponse.json({ message: "Keepalive failed" }, { status: 500 });
  }

  return new NextResponse(null, { status: 204 });
}
