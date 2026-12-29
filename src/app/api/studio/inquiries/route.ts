import { guardStudio, studioReply } from "@/server/studio/http";
import { studioInquiries } from "@/server/studio/inquiries";

export async function GET(request: Request) {
  const actor = await guardStudio(request, "reviewInquiries");
  if (actor instanceof Response) return actor;
  return studioReply({ inquiries: await studioInquiries(actor) });
}
