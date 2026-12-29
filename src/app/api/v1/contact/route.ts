import { persistInquiry } from "@/server/inquiries";
import { limit } from "@/server/rate-limit";
import { handleContact } from "@/server/contact-handler";

export const runtime = "nodejs";
export function POST(request: Request) {
  return handleContact(request, {
    enabled: process.env.CONTACT_INQUIRIES_ENABLED === "true",
    rateLimit: req => limit(req, "contact"),
    store: persistInquiry,
  });
}
