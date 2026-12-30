import { can, type Permission, type StudioActor } from "@/server/studio/access";

export type StudioIcon = "overview" | "inquiries" | "users" | "infrastructure" | "security" | "audit" | "search" | "menu" | "collapse" | "close" | "chevron";

export type StudioModule = {
  href: string;
  label: string;
  icon: StudioIcon;
  group: "Workspace" | "Administration";
  keywords: string;
};

const modules: (StudioModule & { permission?: Permission })[] = [
  { href: "/studio", label: "Overview", icon: "overview", group: "Workspace", keywords: "dashboard home" },
  { href: "/studio/inquiries", label: "Inquiries", icon: "inquiries", group: "Workspace", keywords: "support requests assignment", permission: "reviewInquiries" },
  { href: "/studio/users", label: "Accounts", icon: "users", group: "Administration", keywords: "users people activation", permission: "manageAccounts" },
  { href: "/studio/infrastructure", label: "Infrastructure", icon: "infrastructure", group: "Administration", keywords: "health database redis services", permission: "viewOperations" },
  { href: "/studio/security", label: "Security", icon: "security", group: "Administration", keywords: "session access controls", permission: "viewOperations" },
  { href: "/studio/audit-logs", label: "Audit log", icon: "audit", group: "Administration", keywords: "activity events history", permission: "viewAudit" },
];

export function studioNavigation(actor: StudioActor): StudioModule[] {
  return modules.filter(module => !module.permission || can(actor, module.permission))
    .map(({ href, label, icon, group, keywords }) => ({ href, label, icon, group, keywords }));
}
