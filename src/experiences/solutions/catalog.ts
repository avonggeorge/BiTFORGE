import { tint } from "@/components/layout/navigation/directory";
import { getPage } from "@/lib/pages";

const areas = [
  {
    slug: "enterprise", colour: "#84e5cc",
    goal: "Connect teams and records",
    summary: "Give sales, stock and finance teams a shared view of orders across branches.",
    pilot: "Start with one branch. Follow an order from reservation to payment and reconcile the figures in both the warehouse and finance systems.",
    services: ["enterprise-systems", "automation", "cybersecurity"],
  },
  {
    slug: "startups", colour: "#9bb5ff",
    goal: "Launch a digital product",
    summary: "Build a first release around the task your earliest customers need to complete.",
    pilot: "Launch one customer journey, such as booking an appointment. Watch where early users stop and fix those steps before adding features.",
    services: ["software-engineering", "cloud-infrastructure", "cybersecurity"],
  },
  {
    slug: "government", colour: "#d9a7ff",
    goal: "Move public services online",
    summary: "Make applications easier to submit, review and track on a phone or at a service desk.",
    pilot: "Try one permit application on a low-bandwidth connection. Test keyboard access, staff review and status updates with a small group of applicants.",
    services: ["digital-transformation", "software-engineering", "cybersecurity"],
  },
  {
    slug: "smart-cities", colour: "#65e2ff",
    goal: "Monitor city infrastructure",
    summary: "Connect field sensors to the teams responsible for maintaining public infrastructure.",
    pilot: "Monitor streetlights along one road. Check that a fault reaches the right maintenance crew and that the crew can confirm a repair.",
    services: ["network-infrastructure", "cloud-infrastructure", "managed-services"],
  },
  {
    slug: "industry-4-0", colour: "#ffc781",
    goal: "Reduce production downtime",
    summary: "Use equipment readings and maintenance records to spot recurring production issues.",
    pilot: "Compare readings from one machine with its maintenance log. Ask operators to check proposed alerts before sending them to the wider team.",
    services: ["network-infrastructure", "artificial-intelligence", "automation"],
  },
  {
    slug: "infrastructure-modernization", colour: "#ff9eb6",
    goal: "Replace ageing infrastructure",
    summary: "Move critical systems in stages, with recovery checks and a fallback for each change.",
    pilot: "Move a low-risk workload first. Test access, backups and the route back to the old environment before scheduling a critical system.",
    services: ["cloud-infrastructure", "network-infrastructure", "managed-services"],
  },
] as const;

// Resolve existing route titles on the server. Pass only the six records to the interactive finder.
export function getSolutions() {
  return areas.map(({services, ...area}) => {
    const {title, path} = getPage("/solutions/" + area.slug);
    return {
      ...area, title, path,
      services: services.map(slug => {
        const service = getPage("/services/" + slug);
        return {slug, title: service.title, path:service.path, colour:tint(service)};
      }),
    };
  });
}

export type Solution = ReturnType<typeof getSolutions>[number];
