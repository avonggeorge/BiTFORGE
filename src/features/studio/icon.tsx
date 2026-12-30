import type { StudioIcon } from "./navigation";

const paths: Record<StudioIcon, string> = {
  overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  inquiries: "M3 5h18v14H3z M3 6l9 7 9-7",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M21 21v-2a4 4 0 0 0-3-4 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 3a4 4 0 0 1 0 8",
  infrastructure: "M3 4h18v6H3z M3 14h18v6H3z M7 7h.01 M7 17h.01 M11 7h6 M11 17h6",
  security: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
  audit: "M5 3h14v18H5z M8 7h8 M8 12h8 M8 17h5",
  search: "M15 15l5 5 M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0",
  menu: "M3 6h18 M3 12h18 M3 18h18",
  collapse: "M3 4h18v16H3z M9 4v16 M16 9l-3 3 3 3",
  close: "M5 5l14 14 M19 5L5 19",
  chevron: "M9 6l6 6-6 6",
};

export function Icon({ name }: { name: StudioIcon }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
