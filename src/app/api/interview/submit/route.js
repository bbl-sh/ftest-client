import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

export async function POST(req) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type") || "unknown";
  const assessmentId = url.searchParams.get("id") || "test";

  const buffer = Buffer.from(await req.arrayBuffer());
  const timestamp = Date.now();

  // Create folder name with timestamp
  const folderName = `interview-${assessmentId}-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}`;
  const folderPath = path.join("/Users/bhushanbharat/Desktop", folderName);

  // Create folder if it doesn't exist
  try {
    await fs.mkdir(folderPath, { recursive: true });
  } catch (err) {
    // Folder might already exist, that's fine
  }

  // Determine file extension based on type
  let extension = "webm";
  if (type === "answers" || type === "metadata") {
    extension = "json";
  } else if (type.includes("audio")) {
    extension = "webm";
  }

  // Clean filename (remove timestamp since folder already has it)
  let fileName;
  if (type === "camera") {
    fileName = `camera-recording.${extension}`;
  } else if (type === "screen") {
    fileName = `screen-recording.${extension}`;
  } else if (type.includes("question") && type.includes("audio")) {
    const questionNumber = type.match(/question-(\d+)-audio/)?.[1] || "0";
    fileName = `question-${questionNumber}-audio.${extension}`;
  } else if (type === "answers") {
    fileName = `answers.${extension}`;
  } else if (type === "metadata") {
    fileName = `metadata.${extension}`;
  } else {
    fileName = `${type}.${extension}`;
  }

  const filePath = path.join(folderPath, fileName);
  await fs.writeFile(filePath, buffer);

  return NextResponse.json({
    success: true,
    saved: filePath,
    folder: folderPath,
    type: type,
    size: buffer.length,
  });
}
