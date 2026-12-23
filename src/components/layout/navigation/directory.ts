import { pages } from "@/lib/pages";
import { revealCapabilities } from "@/three/studio/revealChoreography";

export type Destination = {
  title: string;
  path: string;
  group: string;
  summary: string;
};

export const chapters: Destination[] = [
  ["Digital Genesis", "Everything begins with a bit."],
  ["The Forging", "Technology is forged here."],
  ["The Reveal", "We build technology, bit by bit."],
  ["The Ecosystem", "One ecosystem. Endless possibilities."],
  ["The Future", "Engineering tomorrow."],
  ["The Invitation", "Let’s forge the future together."],
].map(([title, summary], index) => ({
  title, summary, path: "/#forge-" + (index + 1), group: "Chapters",
}));

const overview: Record<string, string> = {
  Services: "Find the engineering team for your next application, network or cloud deployment.",
  Solutions: "Explore how we bring software and infrastructure together for different organisations.",
  Products: "Explore the tools behind our cloud, security and automation workflows.",
  Technology: "See how we use computing, data and AI to solve engineering problems.",
  Industries: "Find the services and systems most relevant to your sector.",
  Company: "Meet BiTFORGE and learn how we approach engineering.",
  Resources: "Browse practical guides, research and project stories.",
  Careers: "Explore opportunities to learn, work and grow with BiTFORGE.",
  Investors: "Find company announcements, governance and investor information.",
  Contact: "Discuss a project, request support or propose a partnership.",
  Home: "Follow the six chapters of the BiTFORGE story.",
};

const extras: Destination[] = [
  ["Search", "/search"], ["Sitemap", "/sitemap"], ["Privacy policy", "/privacy-policy"],
  ["Cookie policy", "/cookie-policy"], ["Terms of use", "/terms-of-use"],
  ["Accessibility", "/accessibility"], ["Security disclosure", "/security-disclosure"],
].map(([title, path]) => ({title, path, group: "Site", summary: ""}));

export const sections = pages.filter(p => p.group === p.title)
  .map(p => ({...p, summary: overview[p.group] || p.summary}))
  .sort((a,b) => Object.keys(overview).indexOf(a.title) - Object.keys(overview).indexOf(b.title));
export const directory: Destination[] = [
  ...sections, ...pages.filter(p => p.group !== p.title), ...chapters, ...extras,
];

export function childrenOf(group: string) {
  return directory.filter(p => (p.group === group && p.title !== group) ||
    (group === "Home" && p.group === "Chapters")).sort((a,b) =>
      Number(b.group === "Chapters") - Number(a.group === "Chapters"));
}

export function tint(item: Destination) {
  const service = revealCapabilities.find(c => c.href === item.path);
  if (service) return service.color;
  const hues: Record<string,string> = {
    "/services/enterprise-systems": "#92a0ff", "/services/automation": "#ff94ad", "/services/digital-transformation": "#76ede2",
    Solutions: "#80e5cb", Technology: "#b794ff", Company: "#ffa680", Industries: "#73caff",
    Careers: "#e794ff", Investors: "#ffd38f", Contact: "#69efd2", Products: "#ac9cff",
    Resources: "#78aaff", Chapters: "#9caeff",
  };
  return hues[item.path] || hues[item.group] || "#69dcff";
}

function normalise(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const index = directory.map(item => {
  const aliases: string[] = revealCapabilities.filter(c => c.href === item.path).map(c => c.label);
  if (item.path === "/contact/request-demo") aliases.push("start a project");
  if (item.title.includes("Artificial Intelligence") || item.title === "BitAI") aliases.push("AI");
  if (item.path === "/services/network-infrastructure") aliases.push("wifi wireless LAN WAN fibre fiber routing switching routers switches campus connectivity");
  if (item.path === "/services/managed-services") aliases.push("IT support");
  const title = normalise(item.title);
  const names = normalise([item.title, ...aliases].join(" "));
  const text = normalise([names, item.group, item.summary, item.path].join(" "));
  return {item, title, names, text};
});

export function searchDirectory(input: string) {
  const query = normalise(input);
  if (!query) return [];
  const words = query.split(" ");
  return index.filter(p => words.every(word =>
    word.length === 2 ? p.text.split(" ").some(token => token.startsWith(word)) : p.text.includes(word)))
    .map(p => ({item:p.item, rank: p.title === query ? 0 : p.title.startsWith(query) ? 1 :
      p.names.includes(query) ? 2 : p.item.group.toLowerCase() === query ? 3 : 4}))
    .sort((a,b) => a.rank - b.rank).map(p => p.item);
}
