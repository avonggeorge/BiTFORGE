import { cache } from "react";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { can, getStudioActor, type Permission } from "@/server/studio/access";

export const currentStudioActor = cache(async () => getStudioActor(await headers()));

export async function requireStudioActor(permission?: Permission) {
  const actor = await currentStudioActor();
  if (!actor) redirect("/studio/login");
  if (permission && !can(actor, permission)) notFound();
  return actor;
}
