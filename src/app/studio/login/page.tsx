import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStudioAuth } from "@/server/studio/auth";
import { currentStudioActor } from "@/features/studio/permission-guard";
import { LoginForm } from "../studio-forms";
import styles from "@/features/studio/command.module.css";

export const metadata: Metadata = { title: "Command Centre sign-in", robots: { index: false, follow: false } };

export default async function StudioLogin() {
  if (await currentStudioActor()) redirect("/studio");
  const enabled = Boolean(getStudioAuth());
  return <section className={styles.standalone}>
    <div className={styles.panel}>
      <div className={styles.brand}><span className={styles.brandMark} aria-hidden="true"><i /><i /><i /></span><strong>BiTFORGE</strong></div>
      <h1>Command Centre</h1>
      <p>{enabled ? "Sign in with your Studio account." : "Studio sign-in is unavailable on this instance."}</p>
      {enabled && <LoginForm />}
    </div>
  </section>;
}
