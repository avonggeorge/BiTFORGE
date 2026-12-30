"use client";

import styles from "@/features/studio/command.module.css";

export default function StudioError({ reset }: { error: Error; reset: () => void }) {
  return <section className={styles.standalone}><div className={styles.panel}>
    <h1>Studio is temporarily unavailable</h1>
    <p>Retry to reconnect to the workspace.</p>
    <button type="button" className={styles.commandTrigger} onClick={reset}>Try again</button>
  </div></section>;
}
