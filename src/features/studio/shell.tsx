"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { StudioForm } from "@/app/studio/studio-forms";
import type { StudioModule } from "./navigation";
import { Icon } from "./icon";
import styles from "./command.module.css";

function Brand() {
  return <Link className={styles.brand} href="/studio" aria-label="BiTFORGE Command Centre overview">
    <span className={styles.brandMark} aria-hidden="true"><i /><i /><i /></span>
    <span className={styles.brandType}><strong>BiTFORGE</strong><small>Command Centre</small></span>
  </Link>;
}

function StudioSidebar({ modules, active, compact = false, onNavigate }: {
  modules: StudioModule[]; active: string; compact?: boolean; onNavigate?: () => void;
}) {
  const reduced = useReducedMotion();
  return <nav aria-label="Studio modules" className={styles.nav}>
    {(["Workspace", "Administration"] as const).map(group => {
      const links = modules.filter(module => module.group === group);
      if (!links.length) return null;
      return <div key={group} className={styles.navGroup}>
        <p>{group}</p>
        {links.map(module => <Link key={module.href} href={module.href} prefetch={false}
          aria-label={module.label} title={compact ? module.label : undefined}
          aria-current={module.href === active ? "page" : undefined} className={styles.navLink} onClick={onNavigate}>
          <Icon name={module.icon} />
          <motion.span initial={false} animate={{ opacity: compact ? 0 : 1 }} transition={{ duration: reduced ? 0 : .14 }}>
            {module.label}
          </motion.span>
        </Link>)}
      </div>;
    })}
  </nav>;
}

function StudioBreadcrumbs({ active }: { active: StudioModule | undefined }) {
  return <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
    <Link href="/studio" prefetch={false}>Command Centre</Link><Icon name="chevron" />
    <span aria-current="page">{active?.label ?? "Studio"}</span>
  </nav>;
}

function StudioCommandPalette({ modules, open, dialog, onClose, onNavigate }: {
  modules: StudioModule[]; open: boolean; dialog: React.RefObject<HTMLDialogElement | null>;
  onClose: () => void; onNavigate: (href: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  const results = modules.filter(module => (module.label + " " + module.keywords).toLowerCase().includes(query.trim().toLowerCase()));
  const selected = Math.min(index, results.length - 1);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  function close() { setQuery(""); setIndex(0); onClose(); }
  function keys(event: KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((selected + (event.key === "ArrowDown" ? 1 : results.length - 1)) % results.length);
    }
    if (event.key === "Enter") { event.preventDefault(); onNavigate(results[selected].href); }
  }

  return <dialog ref={dialog} onClose={close} aria-labelledby="studio-search-title" className={styles.palette}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
    {open && <motion.div className={styles.dialogSurface} initial={reduced ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .16 }}>
      <div className={styles.dialogHeader}><h2 id="studio-search-title">Find a module</h2>
        <button className={styles.iconButton} aria-label="Close command palette" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
      </div>
      <div className={styles.searchField}><Icon name="search" />
        <input ref={input} aria-label="Search Studio modules" role="combobox" aria-expanded="true" aria-autocomplete="list"
          aria-controls="studio-command-results" aria-activedescendant={selected >= 0 ? "studio-option-" + selected : undefined}
          placeholder="Search modules" value={query} onChange={event => { setQuery(event.target.value); setIndex(0); }} onKeyDown={keys} />
      </div>
      <div role="listbox" aria-label="Available modules" id="studio-command-results" className={styles.results}>
        {results.map((module, i) => <button type="button" tabIndex={-1} id={"studio-option-" + i} key={module.href}
          role="option" aria-selected={i === selected} onMouseEnter={() => setIndex(i)} onClick={() => onNavigate(module.href)}>
          <Icon name={module.icon} /><span>{module.label}</span><Icon name="chevron" />
        </button>)}
      </div>
      {!results.length && <p role="status" className={styles.muted}>No matching modules.</p>}
      <div className={styles.shortcutHint}><span>Arrow keys to navigate</span><span>Enter to open</span><span>Esc to close</span></div>
    </motion.div>}
  </dialog>;
}

function StudioMobileNavigation({ dialog, modules, active, open, onClose }: {
  dialog: React.RefObject<HTMLDialogElement | null>; modules: StudioModule[]; active: string; open: boolean; onClose: () => void;
}) {
  const reduced = useReducedMotion();
  return <dialog ref={dialog} onClose={onClose} className={styles.drawer} aria-label="Studio navigation"
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
    {open && <motion.div className={styles.drawerSurface} initial={reduced ? false : { x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : .18 }}>
      <div className={styles.drawerTop}><Brand /><button className={styles.iconButton} aria-label="Close navigation"
        onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
      <StudioSidebar modules={modules} active={active} onNavigate={() => dialog.current?.close()} />
    </motion.div>}
  </dialog>;
}

function StudioHeader({ active, name, role, status, onSearch, onMenu }: {
  active: StudioModule | undefined; name: string; role: string; status?: ReactNode; onSearch: () => void; onMenu: () => void;
}) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase()).join("") || "B";
  return <header className={styles.header}>
    <button className={styles.mobileMenu} aria-label="Open navigation" onClick={onMenu}><Icon name="menu" /></button>
    <StudioBreadcrumbs active={active} />
    <div className={styles.headerActions}>
      <button className={styles.commandTrigger} aria-label="Open command palette" onClick={onSearch}>
        <Icon name="search" /><span>Find a module</span><kbd>Ctrl / Cmd K</kbd>
      </button>
      <span className={styles.sessionStatus}>{status ?? <><i />Signed in</>}</span>
      <details className={styles.profile}>
        <summary aria-label="Account menu"><span className={styles.avatar}>{initials}</span><span className={styles.profileRole}>{role}</span></summary>
        <div className={styles.profileMenu}><strong>{name}</strong><p>{role}</p>
          <StudioForm endpoint="/api/auth/sign-out" label="Sign out" signOut />
        </div>
      </details>
    </div>
  </header>;
}

export function StudioShell({ modules, name, role, status, children }: {
  modules: StudioModule[]; name: string; role: string; status?: ReactNode; children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [compact, setCompact] = useState(false);
  const [searching, setSearching] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const palette = useRef<HTMLDialogElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const showSearch = useCallback(() => {
    if (!palette.current || palette.current.open) return;
    mobile.current?.close();
    palette.current.showModal();
    setSearching(true);
  }, []);
  useEffect(() => {
    function shortcuts(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        showSearch();
      }
    }
    window.addEventListener("keydown", shortcuts);
    return () => window.removeEventListener("keydown", shortcuts);
  }, [showSearch]);

  return <div className={styles.shell} data-compact={compact} data-studio-shell>
    <aside className={styles.sidebar}><Brand /><StudioSidebar modules={modules} active={pathname} compact={compact} />
      <button type="button" className={styles.collapse} aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!compact} onClick={() => setCompact(value => !value)}><Icon name="collapse" /><span>Collapse sidebar</span></button>
    </aside>
    <div className={styles.workspace}>
      <StudioHeader active={modules.find(module => module.href === pathname)} name={name} role={role} status={status} onSearch={showSearch}
        onMenu={() => { mobile.current?.showModal(); setDrawerOpen(true); }} />
      <motion.div className={styles.content} key={pathname} initial={reduced ? false : { opacity: .7 }}
        animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : .16 }}>{children}</motion.div>
    </div>
    <StudioMobileNavigation dialog={mobile} modules={modules} active={pathname} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    <StudioCommandPalette modules={modules} dialog={palette} open={searching} onClose={() => setSearching(false)}
      onNavigate={href => { palette.current?.close(); router.push(href); }} />
  </div>;
}
