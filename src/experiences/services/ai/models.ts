// Synthetic examples only. No external service or persistent storage.
export const teams = [
  { name: "Network operations", sample: "Our office Wi-Fi keeps disconnecting during calls.", tickets: [
    "Office wifi disconnecting during video calls", "Slow internet and poor network connection",
    "Router offline internet outage", "Network down no internet access", "High latency and packet loss on the link",
  ]},
  { name: "Account support", sample: "I can't log in after resetting my password.", tickets: [
    "Cannot login after password reset", "Locked out of my account", "Sign in verification code expired",
    "Forgot password account recovery", "Email login failed",
  ]},
  { name: "Billing", sample: "I was charged twice for the same invoice.", tickets: [
    "Charged twice for one invoice", "Duplicate payment refund", "Incorrect amount on monthly bill",
    "Subscription renewal payment failed", "Request an invoice receipt",
  ]},
] as const;

const ignore = new Set("a an the and are after but can cant cannot do does for from how i in is it keeps me my of on one our out please same should that to was we what when where who will with during this need help has have".split(" "));

function terms(text: string) {
  const normal = text.toLowerCase().replace(/wi[\s‐‑–-]*fi/g, "wifi")
    .replace(/log[ -]in/g,"login").replace(/resetting/g,"reset").replace(/[’']/g,"");
  return new Set((normal.match(/[a-z0-9]+/g) ?? []).filter(word => !ignore.has(word)));
}

// Cosine similarity over binary word vectors. Unknown terms count in the query length.
function compare(query: Set<string>, example: Set<string>) {
  const shared = [...query].filter(word => example.has(word));
  const score = shared.length ? shared.length / Math.sqrt(query.size * example.size) : 0;
  return { score, shared };
}

const training = teams.map(team => team.tickets.map(terms));
export function classify(text: string) {
  const query = terms(text);
  const matches = training.map((examples, i) => {
    const best = examples.map(sample => compare(query, sample)).sort((a,b) => b.score - a.score)[0];
    return { name: teams[i].name, ...best };
  });
  const [first, second] = [...matches].sort((a,b) => b.score - a.score);
  const review = first.score < .28 || first.score - second.score < .12;
  return { matches, suggestion: review ? null : first };
}

export const manual = [
  { section: "01", title: "Guest Wi-Fi", question: "How do visitors get Wi-Fi?",
    passage: "Visitors can request a guest Wi-Fi voucher at reception. Each voucher connects one device and expires after eight hours." },
  { section: "02", title: "Data backups", question: "How often are backups taken?",
    passage: "The operations team backs up shared files every night at 22:00 and retains each backup for 30 days." },
  { section: "03", title: "Service outages", question: "Who handles an outage?",
    passage: "Report a service outage to the duty engineer. Include the affected location, the start time and the number of users affected." },
  { section: "04", title: "Account recovery", question: "How do I reset my password?",
    passage: "Choose Forgot password on the sign-in screen. The recovery link goes to your registered email and expires in 15 minutes." },
] as const;

export function searchManual(text: string) {
  const query = terms(text);
  if (!query.size) return [];
  return manual.map(doc => {
    const title = compare(query, terms(doc.title + " " + doc.question));
    const content = compare(query, terms(doc.passage));
    return { ...doc, score: title.score * 2 + content.score };
  }).filter(doc => doc.score > 0).sort((a,b) => b.score - a.score);
}

export const historyMs = [32, 37, 33, 42, 36, 31, 35, 39, 33, 30, 37, 43, 35, 40, 33, 31, 38, 41, 36, 32, 34, 39, 37, 35];
export const meanMs = historyMs.reduce((a,b) => a+b, 0) / historyMs.length;
const variance = historyMs.reduce((sum,x) => sum + (x - meanMs) ** 2, 0) / historyMs.length;
export const limitMs = Math.ceil(meanMs + 3 * Math.sqrt(variance));
export const isSpike = (value: number) => value > limitMs;
