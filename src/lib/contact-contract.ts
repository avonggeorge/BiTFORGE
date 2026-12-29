import {z} from "zod";
// Shared existing API contract. Keep compatibility with all existing inquiry forms.
export const contactSchema=z.object({name:z.string().trim().min(1).max(120),email:z.string().email().max(254),category:z.string().max(100),message:z.string().trim().min(10).max(4000)});
export const contactRawLimit=12000;
export type ContactPayload=z.infer<typeof contactSchema>;
