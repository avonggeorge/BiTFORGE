import type {ContactPayload} from "@/lib/contact-contract";
import {db} from "./database";

// Nested create commits the inquiry and its notification intent together, or neither.
export function persistInquiry(payload: ContactPayload) {
  return db.inquiry.create({
    data: {...payload, notification: {create: {}}},
    select: {id:true},
  });
}
