import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendContactEmail } from "@/lib/mail";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = str(body.name, 100);
  const phone = str(body.phone, 40);
  const email = str(body.email, 160);
  const topic = str(body.topic, 100);
  const productCode = str(body.productCode, 40).toUpperCase();
  const message = str(body.message, 3000);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!phone && !email && !message) {
    return NextResponse.json(
      { error: "Please provide a phone number, email, or message." },
      { status: 400 },
    );
  }

  const record = await db.contactEnquiry.create({
    data: { name, phone, email, topic, productCode, message, status: "new", emailed: false },
  });

  const mailResult = await sendContactEmail({ name, phone, email, topic, productCode, message });
  if (mailResult.sent) {
    await db.contactEnquiry.update({
      where: { id: record.id },
      data: { emailed: true },
    });
  }

  await db.activity.create({
    data: {
      text: `New contact enquiry from ${name}${productCode ? ` (${productCode})` : ""}`,
    },
  });

  return NextResponse.json({
    ok: true,
    id: record.id,
    emailed: mailResult.sent,
  });
}
