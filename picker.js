const repo = "Sachintyagi89/design-systems";
const cards = [...document.querySelectorAll(".card")];
const el = id => document.getElementById(id);
const modal = document.querySelector("dialog");
const modes = [...document.querySelectorAll('[name="mode"]')];
let active, raw, session = 0;

function refresh() {
  session++;
  el("manual").hidden = true;
  el("status").textContent = "";
  el("hint").textContent = modes[0].checked
    ? "Short prompt for assistants that can open public links."
    : "Includes the complete instructions for assistants without web access.";
}

function showSelection() {
  const card = cards.find(c => "#" + c.dataset.key === location.hash);
  if (!card) {
    if (modal.open) modal.close();
    return;
  }
  active = card;
  const file = "systems/" + card.dataset.key + "/DESIGN.md";
  raw = "https://raw.githubusercontent.com/" + repo + "/main/" + file;
  el("guide").href = "https://github.com/" + repo + "/blob/main/" + file;
  el("name").textContent = card.querySelector("h2").textContent;
  el("preview").src = card.querySelector("img").src;
  el("task").placeholder = card.dataset.example;
  refresh();
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function hide() {
  history.replaceState(null, "", location.pathname + location.search);
  modal.close();
  active?.focus({preventScroll:true});
}

async function copy(value, notice, id) {
  try {
    await navigator.clipboard.writeText(value);
    if (id === session) el("status").textContent = notice;
  } catch {
    if (id !== session) return;
    const box = el("manual");
    box.value = value;
    box.hidden = false;
    box.focus();
    box.select();
    el("status").textContent = "Select Copy on your device to copy the text below.";
  }
}

async function makePrompt() {
  refresh();
  const id = session;
  const description = el("task").value.trim();
  if (!description) {
    el("status").textContent = "Describe your project or choose Use example.";
    el("task").focus();
    return;
  }
  const system = el("name").textContent;
  let reference = "Read this design guide first and follow it throughout the build.\n" + raw;
  if (modes[1].checked) {
    try {
      const response = await fetch("systems/" + active.dataset.key + "/DESIGN.md");
      if (!response.ok) throw new Error();
      const guide = await response.text();
      if (!guide.startsWith("# ")) throw new Error();
      reference = guide.trim();
    } catch {
      if (id === session) el("status").textContent = "Couldn’t load the file. Open Read guide below to copy the text.";
      return;
    }
  }
  if (id !== session) return;
  const prompt = [description, "Use " + system + " as the only design system. Respect the current stack, brand and behavior. Check narrow and wide layouts and keyboard access.", reference].join("\n\n");
  await copy(prompt, "Prompt copied. Paste it into Codex or Claude.", id);
}

window.addEventListener("hashchange", showSelection);
el("close").onclick = hide;
modal.oncancel = e => { e.preventDefault(); hide(); };
modal.onclick = e => { if (e.target === modal) hide(); };
el("example").onclick = () => { el("task").value = active.dataset.example; refresh(); el("task").focus(); };
el("task").oninput = refresh;
modes.forEach(radio => radio.onchange = refresh);
el("url").onclick = () => { refresh(); copy(raw, "Raw guide link copied.", session); };
el("copy").onclick = makePrompt;
showSelection();
