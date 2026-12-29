import type { ContactPayload } from "@/lib/contact-contract";
import { db } from "./database";

export async function persistInquiry(payload: ContactPayload, submissionKey?: string) {
  try {
    // A nested write commits the inquiry and outbox event together.
    return await db.inquiry.create({
      data: { ...payload, ...(submissionKey ? { submissionKey } : {}), notification: { create: {} } },
      select: { id: true },
    });
  } catch (error) {
    if (!submissionKey || !(error instanceof Error) || !("code" in error) || error.code !== "P2002") {
      throw error;
    }

    const existing = await db.inquiry.findUnique({
      where: { submissionKey },
      select: { id: true, name: true, email: true, category: true, message: true },
    });
    if (!existing) throw error;

    const samePayload = (
      existing.name === payload.name && existing.email === payload.email &&
      existing.category === payload.category && existing.message === payload.message
    );
    return samePayload ? { id: existing.id } : null;
  }
}
