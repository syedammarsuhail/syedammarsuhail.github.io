// Sample findings for the first screen. They are examples, not from a client.
const FINDINGS = [
  ["high", "pod/checkout restarts 14 times a day", "The container goes over its memory limit, so Kubernetes stops it. Customers see failed payments for a few seconds each time.", "Measure real memory use for a week, raise the limit to fit it, and add an alert for restarts."],
  ["high", "no backup of the database volume", "If the disk or the namespace is deleted, the data is gone. Nobody notices until that day.", "Turn on daily snapshots, then restore one into a test namespace to prove that it works."],
  ["medium", "6 nodes run, 3 are enough", "Pods reserve far more CPU than they use. You pay for machines that mostly wait.", "Lower the requests step by step, then let the autoscaler remove nodes."],
  ["medium", "CI has cluster-admin rights", "Anyone who can change the pipeline can delete everything in the cluster.", "Give the pipeline its own role, limited to the namespaces that it deploys to."],
  ["low", "alerts go to a mailbox nobody reads", "The monitoring works, but a problem at night is found by your customers.", "Keep the five alerts that matter and send them to the chat your team already uses."],
];
const list = document.querySelector(".list"), means = document.querySelector(".means");
const make = (tag, text, name) => { const node = document.createElement(tag); if (text) node.textContent = text; if (name) node.className = name; return node; };
function show(index) {
  const [, title, why, fix] = FINDINGS[index], facts = make("dl");
  for (const [term, text] of [["Why it matters", why], ["What I would do", fix]]) { const group = make("div"); group.append(make("dt", term), make("dd", text)); facts.append(group); }
  means.replaceChildren(make("h3", title), facts);
  [...list.children].forEach((button, at) => button.setAttribute("aria-pressed", String(at === index)));
}
list.replaceChildren(...FINDINGS.map(([level, title], index) => {
  const button = make("button"); button.type = "button";
  button.append(make("b", level, level), make("span", title));
  button.addEventListener("click", () => show(index));
  return button;
}));
show(0);
const copy = document.querySelector("#copy");
copy.hidden = false;
copy.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(document.querySelector("#message").textContent); copy.textContent = "Copied"; }
  catch { copy.textContent = "Select the text and copy it"; }
  setTimeout(() => { copy.textContent = "Copy this message"; }, 2500);
});
