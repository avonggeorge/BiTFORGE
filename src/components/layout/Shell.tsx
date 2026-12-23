"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { pages } from "@/lib/pages";
import Explore from "./navigation/Explore";
import "./navigation/explore.css";

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    dialog.current?.close();
  }, [path]);

  return <>
    <header>
      <Link className="brand" href="/">BiT<span>FORGE</span></Link>
      <button type="button" aria-haspopup="dialog" aria-controls="bf-explore"
        aria-expanded={open} onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}>Explore <span aria-hidden="true">☰</span></button>
    </header>
    <dialog className="bf-explore" id="bf-explore" ref={dialog}
      aria-label="Explore BiTFORGE" onClose={() => setOpen(false)}>
      {open && <Explore path={path} dismiss={() => dialog.current?.close()} />}
    </dialog>
  </>;
}
export function Footer(){return <footer><strong>BiTFORGE / DIGITAL COMMAND DECK</strong><div className="links">{pages.filter(p=>p.title===p.group).map(p=><Link key={p.path} href={p.path}>{p.title}</Link>)}</div><div className="links"><Link href="/privacy-policy">Privacy</Link><Link href="/accessibility">Accessibility</Link><Link href="/sitemap">Sitemap</Link></div><p>We build technology, bit by bit.</p></footer>}
