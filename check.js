// Sample findings for the first screen. They are examples, not from a client.
const FINDINGS = [
  ["high", "Checkout restarts", "Checkout restarts 14 times a day", "The container goes over its memory limit, so Kubernetes stops it. Customers see failed payments for a few seconds each time.", "Measure real memory use for a week, raise the limit to fit it, and add an alert for restarts.", "kubectl describe pod -n shop -l app=checkout"],
  ["high", "No backup", "The database volume has no backup", "If the disk or the namespace is deleted, the data is gone. Nobody notices until that day.", "Turn on daily snapshots, then restore one into a test namespace to prove that it works.", "kubectl get volumesnapshots -A"],
  ["medium", "Idle machines", "6 nodes run, 3 are enough", "Pods reserve far more CPU than they use. You pay for machines that mostly wait.", "Lower the requests step by step, then let the autoscaler remove nodes.", "kubectl top nodes"],
  ["medium", "Too many rights", "The build pipeline has cluster-admin rights", "Anyone who can change the pipeline can delete everything in the cluster.", "Give the pipeline its own role, limited to the namespaces that it deploys to.", "kubectl get clusterrolebindings -o wide | grep cluster-admin"],
];
const $ = (selector) => document.querySelector(selector), list = $(".list"), means = $(".means");
const make = (tag, text, name) => { const node = document.createElement(tag); if (text) node.textContent = text; if (name) node.className = name; return node; };
function show(index) {
  const [level, , title, why, fix, command] = FINDINGS[index], facts = make("dl");
  for (const [term, text] of [["Why it matters", why], ["What I would do", fix]]) { const group = make("div"); group.append(make("dt", term), make("dd", text)); facts.append(group); }
  const how = make("div"), at = make("dd"); at.append(make("pre", command)); how.append(make("dt", "How I check it"), at); facts.append(how);
  means.replaceChildren(make("b", level[0].toUpperCase() + level.slice(1) + " risk", level), make("h3", title), facts);
  [...list.children].forEach((button, place) => button.setAttribute("aria-pressed", String(place === index)));
}
list.replaceChildren(...FINDINGS.map(([level, name], index) => {
  const button = make("button", name, level); button.type = "button";
  button.addEventListener("click", () => show(index));
  return button;
}));
show(0);

// The message builder. Nothing is sent from here: the person sends the text on LinkedIn or by email.
const fields = ["cloud", "nodes", "job", "worry"].map((id) => $("#" + id)), copy = $("#copy");
function write() {
  const [cloud, nodes, job, worry] = fields.map((field) => field.value.trim());
  const text = `Hi Ammar,\nWe run Kubernetes on: ${cloud}\nNumber of nodes: ${nodes}\nWe would like: ${job}\nWhat worries us most: ${worry || "(tell me here)"}`;
  $("#message").textContent = text;
  $("#mail").href = `mailto:sales@nebulens.dev?subject=${encodeURIComponent(job === "I'm not sure yet" ? "Question for Ammar" : job + " for Ammar")}&body=${encodeURIComponent(text.replaceAll("\n", "\r\n"))}`;
}
fields.forEach((field) => field.addEventListener("input", write));
write();
copy.hidden = false;
copy.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("#message").textContent); copy.textContent = "Copied"; }
  catch { copy.textContent = "Select the text and copy it"; }
  setTimeout(() => { copy.textContent = "Copy the message"; }, 2500);
});
