import Link from "next/link";
import { EmptyState, PageHeading, Panel } from "@/features/studio/panels";

export default function StudioNotFound() {
  return <><PageHeading title="Module unavailable" /><Panel title="Studio access">
    <EmptyState>This module is unavailable for your account.</EmptyState>
    <Link href="/studio">Return to overview</Link>
  </Panel></>;
}
