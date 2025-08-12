import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs"; // need Node FS, not edge

export async function POST(req) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type") || "unknown"; // 'screen' or 'camera'
  const assessmentId = url.searchParams.get("id") || "test";

  const buffer = Buffer.from(await req.arrayBuffer());
  const timestamp = Date.now();
  const fileName = `assessment-${assessmentId}-${type}-${timestamp}.webm`;
  const filePath = path.join("/Users/bhushanbharat/Desktop", fileName);

  await fs.writeFile(filePath, buffer);
  return NextResponse.json({ success: true, saved: filePath, type: type });
}
