import { requireStudioActor } from "@/features/studio/permission-guard";
import { PageHeading, SystemHealthPanel } from "@/features/studio/panels";
import { studioHealth } from "@/server/studio/operations";

export default async function Infrastructure() {
  const actor = await requireStudioActor("viewOperations");
  const health = await studioHealth(actor);
  return <>
    <PageHeading title="Infrastructure" description="Availability checks from this application process. Worker execution and delivery remain unverified here." />
    {health && <SystemHealthPanel health={health} />}
  </>;
}
