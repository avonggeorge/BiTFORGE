import { getPage } from "@/lib/pages";

export type ProductId = "bitcore" | "bitcloud" | "bitai" | "bitflow" | "bitvault";
type StoryStep = {
  heading: string;
  explanation: string;
  // Three labels for the example diagram. The same data is available as readable text.
  labels: [string,string,string];
};
type Product = {
  id: ProductId;
  role: string;
  colour: string;
  examples: [StoryStep, StoryStep];
};

const products: Product[] = [
  {
    id: "bitcore", role: "Infrastructure mapping", colour: "#c4a5ff",
    examples: [
      {
        heading: "Find the shared connection",
        explanation: "Staff at the Abuja branch can’t open the order system. BitCore would show that their devices share one gateway and that its primary link has stopped responding.",
        labels: ["Abuja branch", "Gateway", "Link offline"],
      },
      {
        heading: "Trace the workload",
        explanation: "A weekly cloud bill has doubled. BitCore would connect the extra compute usage to a test environment and identify the team responsible for it.",
        labels: ["Cloud account", "Test servers", "QA team"],
      },
    ],
  },
  {
    id: "bitcloud", role: "Cloud visibility", colour: "#80afff",
    examples: [
      {
        heading: "Check the cloud application",
        explanation: "BitCloud would compare checks from three locations. Only Abuja fails, so the team can investigate the branch connection before restarting a healthy cloud service.",
        labels: ["Abuja · Down", "Kano · Up", "Lagos · Up"],
      },
      {
        heading: "Compare two weeks of usage",
        explanation: "BitCloud would show 240 server hours this week against 120 last week. The extra hours come from test servers running after the working day.",
        labels: ["120 h last week", "240 h this week", "120 extra hours"],
      },
    ],
  },
  {
    id: "bitai", role: "Assisted analysis", colour: "#6ae4f9",
    examples: [
      {
        heading: "Suggest a cause for review",
        explanation: "BitAI could group the branch reports and flag a possible carrier outage. An engineer would check the router logs and confirm the fault with the provider.",
        labels: ["12 reports", "1 branch", "Carrier check"],
      },
      {
        heading: "Explain the extra hours",
        explanation: "BitAI could compare the usage change with a recent deployment. The team would check whether the change removed the shutdown schedule.",
        labels: ["Usage spike", "Recent release", "Check schedule"],
      },
    ],
  },
  {
    id: "bitflow", role: "Workflow automation", colour: "#82efd1",
    examples: [
      {
        heading: "Coordinate the switch to backup",
        explanation: "BitFlow would route a change request to the network lead. After approval, an engineer would switch to the backup link and ask the branch to submit a test order.",
        labels: ["Approval", "Backup link", "Order passed"],
      },
      {
        heading: "Restore the shutdown schedule",
        explanation: "BitFlow would ask the QA lead to confirm the testing window. Once approved, the team could restore the schedule and verify the next shutdown.",
        labels: ["QA approval", "Restore timer", "Shutdown verified"],
      },
    ],
  },
  {
    id: "bitvault", role: "Protected records", colour: "#efa6ff",
    examples: [
      {
        heading: "Keep a record of the recovery",
        explanation: "BitVault would keep the approval, routing change and test result together. Authorised staff could review the incident before switching back to the primary link.",
        labels: ["Approval", "Route change", "Test result"],
      },
      {
        heading: "Preserve the cost review",
        explanation: "BitVault would keep the usage report, approval and updated schedule together. Finance could check the next bill against the change without accessing the test environment.",
        labels: ["Usage report", "Approval", "Schedule"],
      },
    ],
  },
];

const connections = [
  {id:"enterprise-dashboard",colour:"#82c7ff",copy:"Preview a shared view of service health, open incidents and the teams handling them."},
  {id:"integrations",colour:"#82efd1",copy:"Plan how your monitoring tools, cloud accounts and ticketing system would exchange data."},
] as const;

function resolve<T extends {id:string}>(item:T) {
  const {title,path} = getPage("/products/"+item.id);
  return {...item,title,path};
}

export function getProducts() {
  return {modules:products.map(resolve), connections:connections.map(resolve)};
}

export type Catalogue = ReturnType<typeof getProducts>;
