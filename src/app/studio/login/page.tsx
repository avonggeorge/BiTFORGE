import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getStudioActor } from "@/server/studio/access";
import { LoginForm } from "../studio-forms";
import styles from "../studio.module.css";

export const metadata: Metadata = { title: "Studio sign-in", robots: { index: false, follow: false } };

export default async function StudioLogin() {
  if (await getStudioActor(await headers())) redirect("/studio");

  return (
    <section className={styles.shell}>
      <div className={styles.signIn}>
        <div className={styles.panel}>
          <h1>BiTFORGE Studio</h1>
          <p>Sign in with your Studio account.</p>
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
