import { NextResponse } from "next/server";
import {
  calculateResult,
  isValidAnswers,
  isValidEmail,
  isValidName,
} from "@/lib/quiz";

interface SubmitPayload {
  name?: unknown;
  email?: unknown;
  answers?: unknown;
}

export async function POST(request: Request) {
  let payload: SubmitPayload;

  try {
    payload = (await request.json()) as SubmitPayload;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 },
    );
  }

  const { name, email, answers } = payload;

  if (!isValidName(name)) {
    return NextResponse.json(
      { error: "Nama minimal 2 karakter." },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Format email belum benar." },
      { status: 400 },
    );
  }

  if (!isValidAnswers(answers)) {
    return NextResponse.json(
      { error: "Jawaban kuis belum lengkap." },
      { status: 400 },
    );
  }

  const result = calculateResult(name, answers);

  // Prototipe tanpa database: email tidak disimpan, hanya hasilnya dicatat di log server.
  console.log(`[BelajarPas] hasil kuis ${result.name}: ${result.dominant}`);

  return NextResponse.json({ result });
}
