import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

// Allow large file uploads and give more time for transcription
export const runtime = "nodejs";
export const maxDuration = 300; // 5 minutes

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("audio") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No audio file provided" },
        { status: 400 }
      );
    }

    console.log(
      `Transcribing: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)}MB, ${file.type})`
    );

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const response = await fetch(
      "https://api.deepgram.com/v1/listen?smart_format=true&punctuate=true&paragraphs=true&model=nova-3",
      {
        method: "POST",
        headers: {
          Authorization: `Token ${process.env.DEEPGRAM_API_KEY}`,
          "Content-Type": file.type || "audio/webm",
        },
        body: buffer,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Deepgram error:", response.status, errorText);
      return NextResponse.json(
        {
          error: `Deepgram error (${response.status}): ${errorText.substring(0, 200)}`,
        },
        { status: 500 }
      );
    }

    const data = await response.json();
    const transcript =
      data?.results?.channels?.[0]?.alternatives?.[0]?.paragraphs?.transcript ||
      data?.results?.channels?.[0]?.alternatives?.[0]?.transcript ||
      "";

    if (!transcript) {
      return NextResponse.json(
        { error: "No speech detected in audio" },
        { status: 400 }
      );
    }

    return NextResponse.json({ transcript });
  } catch (error) {
    console.error("Transcription error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong during transcription",
      },
      { status: 500 }
    );
  }
}