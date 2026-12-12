/* The system named by SYS_NAME / SYS_FULL below, public build. A static
   workstation: the frame, the sign in, and
   every screen render in the visitor's browser from the public export.
   Accounts live in this browser (see the limits stated on the admin
   screen); the records themselves are public paper and are never gated
   by the sign in, which changes presentation and identity only. */
"use strict";

/* The system name lives here and only here in this file: every masthead,
   title, notice, footer and reference string below is built from these
   two constants, so a rename is a two line change. (index.html carries
   the same two strings in its <title> and loading line.) */
const SYS_NAME = "TRACE";
const SYS_FULL = "Tracking and Records Archive for Cold Evidence";
const SYS_TITLE = SYS_NAME + ": " + SYS_FULL;

const INTAKE = "tips@atlasgatepublishing.com";
const NOTICE = "This tool is " + SYS_NAME + ", " + SYS_FULL + ", " +
  "published by Atlas Gate Publishing. Its records are public records, " +
  "published by the agencies named on them and by Atlas Gate Publishing. " +
  "Case tips belong to Crime Stoppers, not to this tool.";
const FOOTER = SYS_TITLE + " · Atlas Gate Publishing. " +
  "Records are public records, published by the agencies named on them. " +
  "Street addresses of private residences are withheld in this build. Case tips belong to Crime Stoppers.";
const IDLE_LIMIT_MS = 30 * 60 * 1000;

/* ------------------------------------------------ storage */
function store(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
function users() { return store("trace_users_v1", []); }
function saveUsers(u) { save("trace_users_v1", u); }
function session() { return store("trace_session_v1", null); }
function saveSession(s) { save("trace_session_v1", s); }
function signinLog() { return store("trace_signin_log_v1", []); }
function saveLog(l) { save("trace_signin_log_v1", l); }
function mySubs() { return store("trace_subs_v1", []); }
function currentUser() {
  const s = session(); if (!s) return null;
  return users().find(u => u.username === s.username) || null;
}

/* ------------------------------------------------ crypto */
function hex(buf) { return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join(""); }
async function hashPassword(password, saltHex) {
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" }, key, 256);
  return hex(bits);
}
function randomHex(n) { return hex(crypto.getRandomValues(new Uint8Array(n)).buffer); }

/* ------------------------------------------------ helpers */
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function chip(label) {
  if (!label) return "";
  const cls = { "Documented": "doc", "Reported": "rep", "Alleged in a source": "all",
    "Not found": "nf", "Derived": "der" }[label] || "der";
  return `<span class="chip ${cls}">${esc(label)}</span>`;
}
function gap(v) { return v ? esc(v) : '<span class="gap">Not stated in the record</span>'; }
function kv(k, v) { return `<div class="k">${esc(k)}</div><div>${v ? esc(v) : '<span class="gap">Not stated in the record</span>'}</div>`; }
function fmtBytes(n) {
  if (n == null) return "Not stated";
  if (n < 1024) return n + " bytes";
  if (n < 1048576) return (n / 1024).toFixed(1) + " KB";
  return (n / 1048576).toFixed(1) + " MB";
}
function browserName(ua) {
  if (/Edg\//.test(ua)) return "Edge";
  if (/Chrome\//.test(ua)) return "Chrome";
  if (/Firefox\//.test(ua)) return "Firefox";
  if (/Safari\//.test(ua)) return "Safari";
  return "Other";
}
function deviceName(ua) {
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua)) return "iPad";
  if (/Android/.test(ua)) return "Android device";
  if (/Windows/.test(ua)) return "Windows computer";
  if (/Macintosh/.test(ua)) return "Mac";
  if (/Linux/.test(ua)) return "Linux computer";
  return "Unknown device";
}

/* ------------------------------------------------ data */
const cache = {};
async function fetchJSON(url) {
  if (cache[url]) return cache[url];
  const r = await fetch(url);
  if (!r.ok) throw new Error("fetch failed: " + url);
  const j = await r.json(); cache[url] = j; return j;
}
const loadMeta = () => fetchJSON("data/meta.json");
const loadIndex = () => fetchJSON("data/search-index.json");
const loadOpened = () => fetchJSON("data/opened.json");
const loadChanges = () => fetchJSON("data/changes.json");
const loadShard = i => fetchJSON("data/agency-" + i + ".json");

/* ------------------------------------------------ frame */
function shell(body, title, active) {
  const u = currentUser();
  const nav = [["#/home", "Workstation Home"], ["#/search", "Name Search"],
    ["#/cases", "Illinois Case Index"], ["#/opened", "Opened Investigations"],
    ["#/records", "Records Library"], ["#/shelf", "Your Shelf"]];
  if (u && u.admin) nav.push(["#/admin", "Administration"]);
  const links = nav.map(([h, t]) =>
    `<a href="${h}" class="${active === h ? "act" : ""}">${t}</a>`).join("");
  const who = u
    ? `<span class="who">${u.picture ? `<img class="avatar" src="${u.picture}" alt="">` : ""}${esc(u.name || u.username)}${u.admin ? " · administrator" : ""} · <a href="#/signout">Sign out</a></span>`
    : `<span class="who"><a href="#/signin">Sign in</a> · <a href="#/create">Create an account</a></span>`;
  document.title = (title ? title + " · " : "") + SYS_TITLE;
  document.getElementById("app").innerHTML = `
<header class="sysbar"><div class="brand">${SYS_NAME}</div>
<div class="sub">${SYS_FULL}</div>
<div class="phase">PUBLIC BUILD</div>
<div class="statusline">SYSTEM STATUS: RECORDS OPEN · NO SIGN IN REQUIRED FOR RECORDS · SIGN IN GOVERNS YOUR SHELF AND ADMINISTRATION ONLY</div>${who}</header>
<nav class="main">${links}</nav>
<main class="wrap">${body}</main>
<footer>${esc(FOOTER)}</footer>`;
  window.scrollTo(0, 0);
}

function submissionSection(caseName) {
  const subj = encodeURIComponent("About the case: " + caseName);
  return `<div class="card"><h2>Submit <span class="n">three different things, three different doors</span></h2>
<div class="sect">A tip about this case</div>
<p>Tips go to Crime Stoppers of Sangamon and Menard Counties. This tool does not collect tips,
does not want them, and holds no tipster's name.
<a href="https://www.cashfortips.us/" target="_blank" rel="noopener">Send the tip to Crime Stoppers</a>.
A tip sent to the newsroom anyway is forwarded to Crime Stoppers.</p>
<div class="sect">A document or a record for this case</div>
<p>Documents and records come to the newsroom intake at
<a href="mailto:${INTAKE}?subject=${subj}">${INTAKE}</a>. What arrives enters the case as an
unverified lead, graded like every other lead, and is published only if it verifies.
<button class="linklike" data-act="shelf-doc">Record this submission on my shelf</button></p>
<div class="sect">A need or a correction about this listing</div>
<p>A wrong date, a missing case, a record that should not stand as published: write to
<a href="mailto:${INTAKE}?subject=${encodeURIComponent("Listing matter: " + caseName)}">${INTAKE}</a>
and mark it a listing matter.
<button class="linklike" data-act="shelf-listing">Record this submission on my shelf</button></p>
<p class="mut">A submitter's identity is protected the same way a tipster's is: it is never
published and never enters this tool.</p></div>`;
}

function noRecord(term, layers, dateStr) {
  return `<div class="norec"><div class="nr1">NO RECORD</div>
<p>No record under the name <b>${esc(term)}</b> in the layers searched: ${esc(layers)}.
Searched ${esc(dateStr)}. A name can sit in the paper under a spelling this search does not
hold; the index carries the names as the sources published them.</p></div>`;
}

/* ------------------------------------------------ auth screens */
function pageSignin1(err) {
  shell(`<div class="card" style="max-width:520px;margin:30px auto">
<h2>Sign in <span class="n">${SYS_NAME} public build</span></h2>
${err ? `<div class="err">${esc(err)}</div>` : ""}
<form id="f-signin1"><label>Username<br>
<input type="text" id="in-user" size="34" autocomplete="username"></label>
<p><button type="submit">Continue</button></p></form>
<p class="mut"><a href="#/create">Create an account</a></p>
<p class="mut">Signing in gives you a name in the system and a shelf for your submissions.
It changes presentation and identity only, never access: the records are the same signed in or out.
The first account created on this build is its administrator.</p></div>`, "Sign In");
  document.getElementById("f-signin1").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("in-user").value.trim();
    if (!name) return pageSignin1("Enter a username.");
    if (!users().find(u => u.username === name))
      return pageSignin1("No account under that username in this browser. Create the account first.");
    sessionStorage.setItem("trace_flow_user", name);
    pageSignin2();
  });
}

function pageSignin2(err) {
  const name = sessionStorage.getItem("trace_flow_user");
  if (!name) return pageSignin1();
  const u = users().find(x => x.username === name);
  const ack = u && u.last_ack_at ? "Public Use Notice Last Acknowledged: " + u.last_ack_at.slice(0, 10) : "";
  shell(`<div class="card" style="max-width:520px;margin:30px auto">
<h2>You are signing in as: ${esc(name)}</h2>
${err ? `<div class="err">${esc(err)}</div>` : ""}
<form id="f-signin2"><label>Password<br>
<input type="password" id="in-pass" size="34" autocomplete="current-password"></label>
<p><button type="submit">Sign in</button></p></form>
<p class="mut">${esc(ack)}</p>
<p class="mut">${esc(NOTICE)}</p>
<p class="mut"><a href="#/create">Create an account</a></p></div>`, "Sign In");
  document.getElementById("f-signin2").addEventListener("submit", async e => {
    e.preventDefault();
    const pw = document.getElementById("in-pass").value;
    const h = await hashPassword(pw, u.salt);
    if (h !== u.hash) return pageSignin2("That password does not match this account.");
    if (u.second_factor_elected) return pageSignin3(u);
    finishSignin(u);
  });
}

function pageSignin3(u, err) {
  if (!sessionStorage.getItem("trace_flow_code")) {
    sessionStorage.setItem("trace_flow_code",
      String(Math.floor(100000 + Math.random() * 900000)));
  }
  const code = sessionStorage.getItem("trace_flow_code");
  shell(`<div class="card" style="max-width:520px;margin:30px auto">
<h2>Second factor <span class="n">elected at creation for this account</span></h2>
${err ? `<div class="err">${esc(err)}</div>` : ""}
<p>This account elected a second factor. On a hosted build the code travels by the channel the
account chose; this free static build has no mail or message service behind it, so the code is
shown here as this build's stand-in delivery: <b class="mono">${esc(code)}</b></p>
<form id="f-signin3"><label>One time passcode<br>
<input type="text" id="in-code" size="12" autocomplete="one-time-code"></label>
<p><button type="submit">Sign in</button></p></form></div>`, "Sign In");
  document.getElementById("f-signin3").addEventListener("submit", e => {
    e.preventDefault();
    if (document.getElementById("in-code").value.trim() !== code)
      return pageSignin3(u, "That code does not match.");
    sessionStorage.removeItem("trace_flow_code");
    finishSignin(u);
  });
}

function finishSignin(u) {
  const all = users();
  const rec = all.find(x => x.username === u.username);
  rec.prev_login_at = rec.last_login_at || null;
  rec.last_login_at = new Date().toISOString();
  rec.last_ack_at = new Date().toISOString();
  saveUsers(all);
  const log = signinLog();
  log.push({ username: rec.username, name_as_entered: sessionStorage.getItem("trace_flow_user") || rec.username,
    at: new Date().toISOString(), user_agent: navigator.userAgent,
    ip: null, provider: null, location: null });
  saveLog(log);
  sessionStorage.removeItem("trace_flow_user");
  saveSession({ username: rec.username, login_at: Date.now(), last_activity: Date.now() });
  location.hash = "#/home";
}

function pageCreate(err, done) {
  if (done) {
    return shell(`<div class="card" style="max-width:520px;margin:30px auto"><h2>Account created</h2>
<p>${esc(done)}</p><p><a class="btn" href="#/signin">Sign in</a></p></div>`, "Create an Account");
  }
  shell(`<div class="card" style="max-width:560px;margin:30px auto">
<h2>Create an account <span class="n">a name in the system, nothing more</span></h2>
${err ? `<div class="err">${esc(err)}</div>` : ""}
<form id="f-create">
<label>Choose a username<br><input type="text" id="c-user" size="34" autocomplete="username"></label><br><br>
<label>Choose a password<br><input type="password" id="c-pass" size="34" autocomplete="new-password"></label><br><br>
<label>Your name (required)<br><input type="text" id="c-name" size="40" autocomplete="name"></label><br><br>
<label>Email (required)<br><input type="email" id="c-email" size="40" autocomplete="email"></label><br><br>
<label>Address (may be left blank)<br><input type="text" id="c-address" size="40" autocomplete="street-address"></label><br><br>
<label>Phone (may be left blank)<br><input type="tel" id="c-phone" size="28" autocomplete="tel"></label><br><br>
<label>Profile picture (optional)<br><input type="file" id="c-pic" accept="image/*"></label>
<p><label><input type="checkbox" id="c-2fa" value="1"> Add a second factor to this account
(offered at creation; required only if the outlet elects it)</label></p>
<p class="mut">${esc(NOTICE)}</p>
<p><label><input type="checkbox" id="c-ack" value="1"> I acknowledge the public use notice above.</label></p>
<p><button type="submit">Create account</button></p></form>
<p class="mut">What you enter here is held in this browser on this build, and on a hosted build
writes only into the private side of the system. It never enters the public build's data.</p></div>`,
    "Create an Account");
  document.getElementById("f-create").addEventListener("submit", async e => {
    e.preventDefault();
    const username = document.getElementById("c-user").value.trim();
    const password = document.getElementById("c-pass").value;
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    if (!username || !password) return pageCreate("A username and a password are both required.");
    if (!name || !email) return pageCreate("Name and email are both required. Phone and address may be left blank.");
    if (!document.getElementById("c-ack").checked)
      return pageCreate("Acknowledge the public use notice to create the account.");
    const all = users();
    if (all.find(u => u.username === username))
      return pageCreate("That username is taken in this browser. Choose another.");
    let picture = null;
    const f = document.getElementById("c-pic").files[0];
    if (f) {
      picture = await new Promise(res => {
        const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => res(null);
        r.readAsDataURL(f);
      });
      if (picture && picture.length > 900000) picture = null;
    }
    const salt = randomHex(16);
    const rec = { username, salt, hash: await hashPassword(password, salt),
      name, email,
      address: document.getElementById("c-address").value.trim(),
      phone: document.getElementById("c-phone").value.trim(),
      picture, admin: all.length === 0,
      second_factor_elected: document.getElementById("c-2fa").checked,
      created_at: new Date().toISOString(), last_login_at: null, prev_login_at: null,
      last_ack_at: new Date().toISOString() };
    all.push(rec); saveUsers(all);
    pageCreate("", rec.admin
      ? "Account created. This is the first account on this build, so it carries the administrator seat: from Administration you can remove any other account and end its standing."
      : "Account created. Sign in with the username and password you chose.");
  });
}

/* ------------------------------------------------ workstation pages */
async function pageHome() {
  const u = currentUser();
  const meta = (await loadMeta()).meta;
  let newHtml;
  if (!u) {
    newHtml = "<p><b>Records open:</b> every case, record, and document in this public build opens " +
      "without an account. Signing in adds a name in the system and a shelf for your submissions; " +
      "it changes nothing about access.</p>";
  } else if (u.prev_login_at) {
    const changes = await loadChanges();
    const n = changes.filter(c => c.detected_at > u.prev_login_at).length;
    newHtml = `<p><b>New since your last visit</b> (${esc(u.prev_login_at.slice(0, 10))}): ` +
      `${n} agency layer change(s) recorded since then; ${meta.opened_cases} opened investigation(s) on the shelf.</p>`;
  } else {
    newHtml = "<p><b>New since your last visit:</b> this is your first visit under this name, so the shelf starts here.</p>";
  }
  shell(`<div class="card"><h2>Workstation home <span class="n">${u ? "signed in as " + esc(u.username) : "public build: records open, no sign in required"}</span></h2>
<form class="inline" id="f-home-search" style="margin-bottom:14px">
<input type="text" id="h-q" size="52" placeholder="Search by name: the front door">
<button type="submit">Search by name</button></form>
<div class="counts">
<a class="countbox" href="#/cases"><div class="n">${Number(meta.agency_cases).toLocaleString()}</div><div class="k">Illinois case index (agency layer)</div></a>
<a class="countbox" href="#/opened"><div class="n">${meta.opened_cases}</div><div class="k">Opened investigations</div></a>
<a class="countbox" href="#/records"><div class="n">${Number(meta.opened_documents).toLocaleString()}</div><div class="k">Records Library (released records)</div></a>
<a class="countbox" href="#/shelf"><div class="n">${mySubs().length}</div><div class="k">Submission references on your shelf</div></a>
<a class="countbox" href="#/opened/lipskis-2013"><div class="n">1</div><div class="k">Opened case file: Lipskis, 2013</div></a>
<a class="countbox" href="#/opened/lipskis-2013/evidence"><div class="n">3</div><div class="k">Evidence log: opened case</div></a>
<a class="countbox" href="#/opened/lipskis-2013/documents"><div class="n">${Number(meta.opened_documents).toLocaleString()}</div><div class="k">Documents register: opened case</div></a></div>
${newHtml}</div>
<div class="card"><h2>How this tool works</h2>
<p>Every Illinois case here carries the agency layer: what the public systems publish, in their
words, attributed to the publishing source. When an investigation by Atlas Gate Publishing
releases with its story, that case gains its investigation layer here, one case at a time.
Nothing about a case still being worked is shown, or hinted, before its release.</p></div>`,
    "Workstation Home", "#/home");
  document.getElementById("f-home-search").addEventListener("submit", e => {
    e.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(document.getElementById("h-q").value.trim());
  });
}

function matchEntry(e, q, mode) {
  const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!toks.length) return false;
  let field;
  if (mode === "place") field = (e.l || "") + " " + (e.s || "");
  else if (mode === "agency") field = (e.a || "") + " " + (e.s || "");
  else if (mode === "number") field = e.k || "";
  else field = e.n || "";
  const f = field.toLowerCase();
  return toks.every(t => f.includes(t));
}

function miniAgency(e) {
  return `<div class="mini"><div><a class="nm" href="#/case/${encodeURIComponent(e.k)}">${esc(e.n || "Unnamed in the listing")}</a>
<div class="cl">${esc(e.t || "Case")} · ${esc(e.s || "")}</div>
<div class="fs">${esc(e.d || "")}${e.d && e.l ? " · " : ""}${esc(e.l || "")}</div></div></div>`;
}
function miniOpenedPerson(e) {
  const pnum = e.k.split("|").pop();
  const slug = openedSlug;
  return `<div class="mini"><div><a class="nm" href="#/opened/${slug}/person/${encodeURIComponent(pnum)}">${esc(e.n || "")}</a>
<div class="cl">${esc(e.t || "Person")} · opened investigation</div>
<div class="fs">${esc(e.l || "")}</div></div></div>`;
}
let openedSlug = "lipskis-2013";

async function pageSearch(q, mode) {
  mode = mode || "name";
  let results = "";
  if (q) {
    const idx = (await loadIndex()).index;
    const hits = idx.filter(e => matchEntry(e, q, mode));
    const shown = hits.slice(0, 60);
    let blocks = shown.map(e => e.shard === -1 ? miniOpenedPerson(e) : miniAgency(e)).join("");
    if (hits.length > 60) blocks += `<p class="mut">Showing the first 60 of ${hits.length} hits. Narrow the search to see the rest.</p>`;
    if (!hits.length) blocks = noRecord(q, "the Illinois agency layer; the opened investigations layer",
      new Date().toISOString().slice(0, 10));
    results = `<div class="card"><h2>Hits for &ldquo;${esc(q)}&rdquo;</h2>${blocks}</div>`;
  }
  const modes = [["name", "Name"], ["place", "Place"], ["agency", "Agency"], ["number", "Case number"]];
  shell(`<div class="card"><h2>Name search <span class="n">a search returns records; an empty answer is stated as an answer</span></h2>
<form class="inline" id="f-search">
<input type="text" id="s-q" value="${esc(q || "")}" size="46" placeholder="A name">
<select id="s-mode">${modes.map(([v, t]) => `<option value="${v}" ${v === mode ? "selected" : ""}>${t}</option>`).join("")}</select>
<button type="submit">Search</button></form></div>${results}`, "Search", "#/search");
  document.getElementById("f-search").addEventListener("submit", e => {
    e.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(document.getElementById("s-q").value.trim()) +
      "&mode=" + document.getElementById("s-mode").value;
  });
}

async function pageCases(source, page) {
  const data = await loadIndex();
  page = page || 1;
  let rows = data.index.filter(e => e.shard >= 0 && (!source || e.s === source));
  const total = rows.length;
  rows = rows.slice((page - 1) * 100, page * 100);
  const opts = ['<option value="">All sources</option>'].concat(
    data.sources.map(s => `<option value="${esc(s)}" ${s === source ? "selected" : ""}>${esc(s)}</option>`)).join("");
  const blocks = rows.map(miniAgency).join("");
  const pages = Math.ceil(total / 100);
  shell(`<div class="card"><h2>Illinois case index <span class="n">${total.toLocaleString()} listings · the agency layer, as published</span></h2>
<form class="inline" id="f-cases"><select id="c-src">${opts}</select>
<button type="submit">Show</button></form>
<p class="mut">Page ${page} of ${pages}. ${page > 1 ? `<a href="#/cases?source=${encodeURIComponent(source || "")}&page=${page - 1}">Previous</a> · ` : ""}${page < pages ? `<a href="#/cases?source=${encodeURIComponent(source || "")}&page=${page + 1}">Next</a>` : ""}</p>
${blocks}</div>`, "Illinois Case Index", "#/cases");
  document.getElementById("f-cases").addEventListener("submit", e => {
    e.preventDefault();
    location.hash = "#/cases?source=" + encodeURIComponent(document.getElementById("c-src").value);
  });
}

async function pageAgencyCase(key) {
  const idx = (await loadIndex()).index;
  const e = idx.find(x => x.k === key && x.shard >= 0);
  if (!e) return shell(`<div class="card"><h2>Case not found</h2><p>No agency listing under that key in this build.</p></div>`, "Case");
  const shard = await loadShard(e.shard);
  const r = shard.find(x => x.key === key);
  if (!r) return shell(`<div class="card"><h2>Case not found</h2></div>`, "Case");
  const changes = (await loadChanges()).filter(c => c.source_case_key === key);
  const photo = r.photo_ref
    ? `<img src="${esc(r.photo_ref)}" alt="Photograph from the listing"><div class="credit">Photograph as published by ${esc(r.source_name)}<br>Listing pulled ${esc((r.last_seen_at || "").slice(0, 10))}</div>`
    : '<div class="nophoto">No photograph in the listing.</div>';
  const strip = [["Date", r.case_date ? esc(r.case_date) + (r.case_date_basis ? ` <span class="mut">(${esc(r.case_date_basis)})</span>` : "") : null],
    ["Location", r.location_text], ["Agency", r.agency_text], ["Status", r.status_text],
    ["Source case number", r.source_case_number]]
    .map(([k, v]) => `<div class="fld"><div class="k">${k}</div><div class="v">${v || "Not stated in the listing"}</div></div>`).join("");
  const docs = (r.documents || []).map(d =>
    `<tr><td class="mono">${esc(d.file_name)}</td><td class="mono">${Number(d.bytes).toLocaleString()}</td>
<td class="mono">${esc((d.sha256 || "").slice(0, 16))}…</td>
<td><a href="agency-docs/${esc(d.rel_path)}" download>Download</a></td></tr>`).join("");
  const hist = changes.length
    ? changes.map(c => `<tr><td class="mono">${esc(c.detected_at.slice(0, 10))}</td><td>${esc(c.change_type)}</td><td>${esc(c.field || "")}</td></tr>`).join("")
    : '<tr><td colspan="3" class="gap">No change recorded since the first pull held here.</td></tr>';
  shell(`<div class="hdrwrap"><div class="hdr"><div class="photo">${photo}</div>
<div><h1>${esc(r.victim_name || "Unnamed in the listing")}</h1>
<div class="classline">${esc(r.case_type || "Case")} · ${esc(r.source_name)}</div>
<div class="strip">${strip}</div></div></div></div>
<div class="card"><h2>The listing, as published</h2>
${r.summary_text ? `<p>${esc(r.summary_text)}</p>` : '<p class="gap">The listing carries no summary text.</p>'}
${r.reward_text ? `<p><b>Reward, as published:</b> ${esc(r.reward_text)}</p>` : ""}
${r.tips_text ? `<p><b>Where tips go, as published:</b> ${esc(r.tips_text)}</p>` : ""}
${r.coverage_note ? `<p class="mut">${esc(r.coverage_note)}</p>` : ""}
<div class="kv"><div class="k">Listing</div><div class="mono">${esc(r.source_case_url || "Not stated")}</div>
<div class="k">First pulled</div><div class="mono">${esc((r.first_seen_at || "").slice(0, 10) || "Not stated")}</div>
<div class="k">Last pulled</div><div class="mono">${esc((r.last_seen_at || "").slice(0, 10) || "Not stated")}</div></div></div>
${docs ? `<div class="card"><h2>Captures held behind this listing</h2>
<table><tr><th>File</th><th>Bytes</th><th>SHA 256</th><th></th></tr>${docs}</table></div>` : ""}
<div class="card"><h2>Refresh history</h2>
<table><tr><th>Detected</th><th>Change</th><th>Field</th></tr>${hist}</table></div>
${submissionSection(r.victim_name || "this case")}`, r.victim_name || "Case");
  wireShelfButtons();
}

/* ------------------------------------------------ opened case */
const TABS = [["", "Case"], ["/persons", "Persons"], ["/evidence", "Evidence Log"],
  ["/leads", "Lead Board"], ["/timeline", "Timeline"], ["/links", "Links"],
  ["/documents", "Documents"], ["/sources", "Sources"], ["/analysis", "Analysis"]];
function tabsHtml(slug, active) {
  return `<nav class="main tabs">` + TABS.map(([s, t]) =>
    `<a href="#/opened/${slug}${s}" class="${s === active ? "act" : ""}">${t}</a>`).join("") + "</nav>";
}
function personHeader(opened, p) {
  const prim = (p.photos || []).find(x => x.is_primary) || (p.photos || [])[0];
  const photo = prim
    ? `<img src="photos/${esc(prim.image_file.split("/").pop())}" alt="Photograph of ${esc(p.name)}"><div class="credit">${esc(prim.credit_line || "")}<br>Captured ${esc((prim.capture_date || "").slice(0, 10))}</div>`
    : '<div class="nophoto">No photograph in the public record.</div>';
  const strip = [["Locality", p.locality], ["Role", p.role], ["Age at the incident", p.age_at_incident]]
    .map(([k, v]) => `<div class="fld"><div class="k">${k}</div><div class="v">${v ? esc(v) : "Not stated"}</div></div>`).join("");
  return `<div class="hdrwrap"><div class="hdr"><div class="photo">${photo}</div>
<div><h1>${esc(p.name)}</h1>
${p.name_variants ? `<div class="variants">Also in the record as: ${esc(p.name_variants)}</div>` : ""}
<div class="classline">${esc(p.role || "Person")}</div><div class="strip">${strip}</div></div></div></div>`;
}


/* -------------------------------------------- case header block */
function caseBar(c) {
  const cells = [["Case", c.name], ["Case number (agency)", c.agency_case_number || "None in the public record"],
    ["System file", c.slug], ["Status", c.case_status_vocab || c.status || "Not stated in the record"],
    ["Primary agency", c.first_agency || "Not stated in the record"],
    ["Classification", c.case_type_vocab || "Not stated in the record"]]
    .map(([k, v]) => `<div class="cbcell"><div class="k">${esc(k)}</div><div class="v mono">${esc(v)}</div></div>`).join("");
  return `<div class="casebar">${cells}</div>
<div class="caution">CAUTION: A status, title, or entry in a record is an operational entry in that record. It is not a finding of guilt or innocence, and no entry on this screen states one.</div>`;
}

/* -------------------------------------------- evidence matching */
const EV_STOP = new Set(["evidence","submitted","submit","scene","the","and","for","with","from",
  "items","item","itemized","examination","record","records","this","that","shown"]);
const EV_SYN = { photographs: ["photo"], photograph: ["photo"], photos: ["photo"],
  autopsy: ["coroner", "inquest"], coroner: ["autopsy", "inquest"] };
function evidenceTerms(e) {
  const raw = ((e.name || "") + " " + (e.item_type || "")).toLowerCase()
    .split(/[^a-z0-9]+/).filter(Boolean);
  const terms = [];
  for (const t of raw) {
    if (EV_STOP.has(t)) continue;
    if (t.length < 3) continue;
    if (t.length < 4 && t !== "fbi") continue;
    if (!terms.includes(t)) terms.push(t);
    for (const syn of (EV_SYN[t] || [])) if (!terms.includes(syn)) terms.push(syn);
  }
  return terms;
}
function evidenceMatches(e, docs) {
  const terms = evidenceTerms(e);
  const hay = d => ((d.rel_path || "") + " " + (d.title || "") + " " +
    (d.source_url || "") + " " + (d.kind || "")).toLowerCase();
  return { terms, matches: docs.filter(d => terms.some(t => hay(d).includes(t))) };
}

async function pageOpenedList() {
  const o = await loadOpened();
  const c = o.case;
  const v = o.persons.find(p => p.role === "Victim");
  shell(`<div class="card"><h2>Opened investigations <span class="n">cases whose stories have released; one at a time, on the series cadence</span></h2>
<div class="mini"><div><a class="nm" href="#/opened/${esc(c.slug)}">${esc(c.name)}</a>
<div class="cl">${esc(c.case_type_vocab || "Opened investigation")}</div>
<div class="fs">${esc(c.crime_date || "")} · ${esc(c.location || "")}${v ? " · " + esc(v.name) : ""}</div></div></div></div>`,
    "Opened Investigations", "#/opened");
}

async function pageOpenedCase(slug) {
  const o = await loadOpened(); const c = o.case;
  const victims = o.persons.filter(p => p.role === "Victim");
  const headers = victims.map(p => personHeader(o, p)).join("");
  const locgrid = o.locations.map(l =>
    `<td style="width:25%"><b>${esc(l.role)}</b><br>${esc(l.date_text || "")}` +
    (l.time_text ? `<br>${esc(l.time_text)}` : "") +
    `<br>${esc(l.location_name || "")}<br>${esc(l.place_locality || "")}` +
    `<br><span class="mut">Event site: ${esc(l.event_site || "")}</span>` +
    `<br>${chip(l.label)} <span class="mut">${esc(l.basis || "")}</span></td>`).join("");
  const solrows = o.solvability.map(r =>
    `<tr><td class="mono">${r.factor_no}</td><td>${esc(r.factor_group || "")}</td>
<td>${esc(r.factor_text || "")}</td><td>${esc((r.answer || "Not scored").slice(0, 200))}</td>
<td>${chip(r.answer_label)}</td></tr>`).join("");
  shell(`${tabsHtml(slug, "")}${caseBar(c)}${headers}
<div class="card"><h2>Case Administration</h2><div class="kv">
${kv("Case status", c.case_status_vocab || c.status)}
${kv("Primary investigating agency", c.first_agency)}
<div class="k">Additional investigating agency</div><div>${c.additional_agency ? esc(c.additional_agency) : "Not stated in the record"}</div>
<div class="k">Agency case number(s)</div><div>${c.agency_case_number ? esc(c.agency_case_number) : "None in the public record"}</div>
<div class="k">The story</div><div>${c.story_url ? `<a href="${esc(c.story_url)}">${esc(c.story_url)}</a>` : "Not linked yet"}</div>
</div></div>
<div class="card"><h2>Narrative</h2><p>${esc(c.summary || "")}</p></div>
<div class="card"><h2>Dates &amp; Locations <span class="n">locality only: street addresses of private residences are withheld in this build</span></h2>
<table><tr>${locgrid}</tr></table></div>
<div class="card"><h2>Solvability worksheet <span class="n">as published with the story</span></h2>
<table><tr><th>#</th><th>Group</th><th>Factor</th><th>Answer</th><th>Label</th></tr>${solrows}</table></div>
${submissionSection(c.name)}`, c.name, "#/opened");
  wireShelfButtons();
}

async function pageOpenedPersons(slug) {
  const o = await loadOpened();
  const blocks = o.persons.map(p =>
    `<div class="mini"><div><a class="nm" href="#/opened/${slug}/person/${encodeURIComponent(p.key.split("|").pop())}">${esc(p.name)}</a>
<div class="cl">${esc(p.role || "Person")}</div>
<div class="fs">${esc(p.status || "Status not stated in the record")}</div></div></div>`).join("");
  shell(`${tabsHtml(slug, "/persons")}<div class="card"><h2>Person records <span class="n">${esc(o.case.name)}</span></h2>${blocks}</div>`,
    "Persons", "#/opened");
}

async function pageOpenedPerson(slug, pnum) {
  const o = await loadOpened();
  const p = o.persons.find(x => x.key === slug + "|" + pnum);
  if (!p) return shell(`<div class="card"><h2>Person not found</h2></div>`, "Person");
  const refrows = (p.cross_refs || []).map(r =>
    `<tr><td>${esc(r.system)}</td><td class="mono">${esc(r.number_text)}</td><td>${esc(r.source_name || "")}</td></tr>`).join("")
    || '<tr><td colspan="3" class="gap">No cross-system number is stated for this person in any public source published here.</td></tr>';
  const smtrows = (p.smt || []).map(s =>
    `<tr><td>${esc(s.location_on_body)}</td><td>${esc(s.side)}</td><td>${esc(s.smt_type)}</td><td>${esc(s.description)}</td></tr>`).join("")
    || '<tr><td colspan="4" class="gap">None in the record.</td></tr>';
  const photoblocks = (p.photos || []).map(ph =>
    `<p><img class="docimg" src="photos/${esc(ph.image_file.split("/").pop())}" alt="Photograph of ${esc(p.name)}"><br>
<span class="mut">${esc(ph.credit_line || "")} · captured ${esc((ph.capture_date || "").slice(0, 10))}</span><br>
<a href="photos/${esc(ph.image_file.split("/").pop())}" download>Download this photograph</a></p>`).join("");
  shell(`${tabsHtml(slug, "/persons")}${personHeader(o, p)}
<div class="caution">CAUTION: A status or title in a record is an operational entry in that record. It does not in itself state any degree of guilt or innocence.</div>
<div class="card"><h2>Person record <span class="n">the public facts and the locality; street addresses of private residences and of living persons are withheld, and the withheld fields do not exist in this build</span></h2>
<div class="sect">Standing</div><div class="kv">
${kv("Role", p.role)}${kv("Status", p.status)}${kv("Locality", p.locality)}
${kv("County", p.residence_county)}${kv("State", p.residence_state)}
</div>
<div class="sect">Identity and physical fact set</div><div class="kv">
${kv("Date of birth, as published", p.dob_text)}${kv("Age at the incident", p.age_at_incident)}
${kv("Sex", p.sex)}${kv("Race / appearance (source's terms)", p.race_appearance)}
${kv("Height", p.height_text)}${kv("Weight", p.weight_text)}
${kv("Hair color", p.hair_color)}${kv("Hair length", p.hair_length)}
${kv("Eye color", p.eye_color)}${kv("Facial hair", p.facial_hair)}
${kv("Outstanding features", p.outstanding_features)}
${kv("Clothing, jewelry, possessions", p.clothing_possessions)}
</div>
<div class="sect">Scars, marks, tattoos, piercings</div>
<table><tr><th>Location on body</th><th>Left / Center / Right</th><th>Type</th><th>Description</th></tr>${smtrows}</table>
<div class="sect">Background</div><div class="kv">
${kv("Occupation(s)", p.occupation)}${kv("Marital status", p.marital_status)}
${kv("Living arrangements", p.living_arrangements)}
</div>
<div class="sect">Cross-system numbers the public record carries</div>
<table><tr><th>System</th><th>Number</th><th>Source</th></tr>${refrows}</table>
${p.notes ? `<div class="sect">Notes, as published</div><p>${esc(p.notes)}</p>` : ""}
${photoblocks ? `<div class="sect">Photographs on this record</div>${photoblocks}` : ""}
<div class="sect">The case file</div>
<p>The documents released with this case stand in the case register, one click from here:
<a href="#/opened/${slug}/documents">open the documents register</a>. Every document the build
carries downloads free from its own screen.</p>
</div>${submissionSection(o.case.name)}`, p.name, "#/opened");
  wireShelfButtons();
}

function docRow(slug, d) {
  const dl = d.ships_file
    ? `<a href="docs/${d.id}${esc(d.ext || "")}" download>Download</a>`
    : `<span class="mut">Original held in the case archive; not carried in this build</span>`;
  return `<tr><td class="mono"><a href="#/opened/${slug}/doc/${d.id}">${esc(d.rel_path)}</a></td>
<td>${esc(d.kind || "")}</td><td class="mono">${Number(d.bytes || 0).toLocaleString()}</td>
<td>${esc(d.title || "")}</td><td>${dl}</td></tr>`;
}

async function pageOpenedSimple(slug, which, evKey) {
  const o = await loadOpened(); const c = o.case;
  let inner = ""; let evDocs = null;
  if (which === "evidence") {
    const trs = o.evidence.map(e => {
      const m = evidenceMatches(e, o.documents);
      const link = m.matches.length
        ? `<a href="#/opened/${slug}/documents?ev=${encodeURIComponent(e.item_key)}">Open the register: ${m.matches.length.toLocaleString()} record(s) naming ${esc(m.terms.join(", "))}</a>`
        : `<span class="gap">No file carried in this build names this item, and the item itself is not held.</span><br><a href="#/opened/${slug}/documents?ev=${encodeURIComponent(e.item_key)}">Open the register anyway</a>`;
      return `<tr><td class="mono">${esc(e.item_key)}</td><td><b>${esc(e.name)}</b><br><span class="mut">${esc(e.item_type || "")}</span></td>
<td>${esc(e.what_record_says || "")}</td><td>${esc(e.collected_by || "Not stated")}</td>
<td>${esc(e.testing_shown || "")}</td><td><b>${esc(e.status_ladder || "Not stated in the record")}</b><br><span class="mut">${esc(e.status_detail || "")}</span></td>
<td>${esc(e.custody_disposition || "Not stated in the record")}</td>
<td>${esc(e.metadata_gap || "Not stated in the record")}</td>
<td>${link}</td></tr>`;
    }).join("");
    inner = `<h2>Evidence log <span class="n">the public record's inventory only; the agency's own evidence and property log is not public</span></h2>
<table><tr><th>Item</th><th>Name</th><th>What the record says</th><th>Collected by</th><th>Testing shown</th><th>Status</th><th>Custody and disposition</th><th>Gap</th><th>Records</th></tr>${trs}</table>
<p class="mut">Each item links into the <a href="#/opened/${slug}/documents">documents register</a> filtered to the records whose file, title, or source names it. Every file the build carries downloads free from its own screen in the register.</p>`;
  } else if (which === "leads") {
    const trs = o.leads.map(l =>
      `<tr><td class="mono">${esc(l.lead_number)}</td><td>${esc(l.substance || "")}</td>
<td>${esc(l.group_name || "")}</td><td>${esc(l.answered_state || "")}</td><td>${esc(l.disposition || "")}</td></tr>`).join("");
    inner = `<h2>Lead board <span class="n">published state only; internal grades do not exist in this build</span></h2>
<table><tr><th>No.</th><th>Lead</th><th>Group</th><th>State</th><th>Disposition</th></tr>${trs}</table>`;
  } else if (which === "timeline") {
    const dated = o.events.filter(e => e.date_sort);
    const und = o.events.filter(e => !e.date_sort);
    const evs = dated.map(e =>
      `<div class="ev"><span class="dt">${esc(e.date_text || "")}</span> ${chip(e.label)}<br>${esc(e.description || "")}</div>`).join("");
    const urows = und.map(e =>
      `<tr><td class="mono">${esc(e.date_text || "")}</td><td>${esc((e.description || "").slice(0, 300))}</td><td>${chip(e.label)}</td></tr>`).join("");
    inner = `<h2>Timeline</h2><div class="tl">${evs}</div>
<div class="sect">Undated and period only entries (${und.length})</div>
<table><tr><th>Date as stated</th><th>Entry</th><th>Label</th></tr>${urows}</table>`;
  } else if (which === "links") {
    const trs = o.links.map(r =>
      `<tr><td><b>${esc(r.linked_label)}</b></td><td>${esc(r.agency || "")}</td>
<td>${esc(r.linkage_basis || "")}</td><td>${esc(r.route || "")}</td><td>${chip(r.label)}</td></tr>`).join("");
    inner = `<h2>Link view <span class="n">a comparison that found nothing is a row with basis No: a documented negative is a result</span></h2>
<table><tr><th>Compared case or set</th><th>Agency</th><th>Linkage basis</th><th>Route and result</th><th>Label</th></tr>${trs}</table>`;
  } else if (which === "documents") {
    let evBanner = "";
    if (evKey) {
      const e = o.evidence.find(x => x.item_key === evKey);
      if (e) {
        const m = evidenceMatches(e, o.documents);
        evBanner = `<div class="caution">REGISTER FILTERED TO EVIDENCE ITEM <span class="mono">${esc(e.item_key)}</span>: ${esc(e.name)}. ` +
          (m.matches.length
            ? `${m.matches.length.toLocaleString()} record(s) name ${esc(m.terms.join(", "))} in their file, title, or source. `
            : `No file carried in this build names this item, and the item itself is not held; the full register stands below. `) +
          `<a href="#/opened/${slug}/documents">Show the full register</a></div>`;
        evDocs = m.matches.length ? m.matches : null;
      }
    }
    inner = `<h2>Documents register <span class="n">${o.documents.length.toLocaleString()} released records; open a row to read the document, or download it from the row</span></h2>
${evBanner}
<form class="inline" id="f-docfilter"><input type="text" id="d-q" size="46" placeholder="Filter by file, title, or source">
<button type="submit">Filter</button></form>
<p class="mut" id="d-count"></p>
<table><tr><th>File</th><th>Kind</th><th>Bytes</th><th>Title</th><th></th></tr><tbody id="d-body"></tbody></table>
<p><button id="d-more" type="button">Show more</button></p>`;
  } else if (which === "sources") {
    const trs = o.agency_layer.map(a =>
      `<tr><td>${esc(a.source_name)}</td><td>${esc(a.item_kind || "")}</td>
<td><b>${esc(a.title || "")}</b><br><span class="mut">${esc(a.summary || "")}</span></td>
<td class="mono">${esc(a.source_url || "")}</td><td class="mono">${esc((a.captured_at || "").slice(0, 10))}</td></tr>`).join("");
    inner = `<h2>Sources <span class="n">the agency layer items standing behind this case</span></h2>
<table><tr><th>Source</th><th>Kind</th><th>Item</th><th>Published at</th><th>Captured</th></tr>${trs}</table>`;
  } else if (which === "analysis") {
    const parts = {};
    for (const h of o.hypotheses) (parts[h.part] = parts[h.part] || []).push(h);
    inner = `<h2>Analysis <span class="n">the published hypotheses and their standing, as released with the story</span></h2>` +
      Object.keys(parts).sort().map(part =>
        `<div class="sect">${esc(part)}</div>` + parts[part].map(h =>
          `<p><b class="mono">${esc(h.hyp_key)}</b> ${esc(h.statement || "")}<br>
<span class="mut">Standing: ${esc(h.status || "Not stated")}${h.basis ? " · " + esc(h.basis) : ""}</span></p>`).join("")).join("");
  }
  shell(`${tabsHtml(slug, "/" + which)}<div class="card">${inner}</div>${submissionSection(c.name)}`,
    c.name, "#/opened");
  wireShelfButtons();
  if (which === "documents") wireDocFilter(slug, evDocs || o.documents);
}

function wireDocFilter(slug, docs) {
  let shown = 0; const PAGE = 200; let filtered = docs;
  const body = document.getElementById("d-body");
  const count = document.getElementById("d-count");
  function renderMore() {
    const slice = filtered.slice(shown, shown + PAGE);
    body.insertAdjacentHTML("beforeend", slice.map(d => docRow(slug, d)).join(""));
    shown += slice.length;
    count.textContent = `Showing ${shown.toLocaleString()} of ${filtered.length.toLocaleString()} documents.`;
    document.getElementById("d-more").style.display = shown < filtered.length ? "" : "none";
  }
  document.getElementById("d-more").addEventListener("click", renderMore);
  document.getElementById("f-docfilter").addEventListener("submit", e => {
    e.preventDefault();
    const q = document.getElementById("d-q").value.trim().toLowerCase();
    filtered = q ? docs.filter(d => (d.rel_path + " " + (d.title || "") + " " + (d.source_url || "")).toLowerCase().includes(q)) : docs;
    body.innerHTML = ""; shown = 0; renderMore();
  });
  renderMore();
}

async function pageOpenedDocument(slug, did) {
  const o = await loadOpened();
  const d = o.documents.find(x => x.id === Number(did));
  if (!d) return shell(`<div class="card"><h2>Document not found</h2></div>`, "Document");
  const ext = (d.ext || "").toLowerCase();
  let render;
  if (!d.ships_file) {
    render = `<div class="err">The original file (${fmtBytes(d.bytes)}) is held in the case archive and is not
carried in this build. Its register entry and text layer stand here as the record this build serves.</div>`;
  } else if ([".jpg", ".jpeg", ".png", ".gif"].includes(ext)) {
    render = `<div><img class="docimg" src="docs/${d.id}${esc(d.ext)}" alt="Document image"></div>`;
  } else if (ext === ".pdf") {
    render = `<div><embed src="docs/${d.id}${esc(d.ext)}" type="application/pdf"></div>`;
  } else if (ext === ".m4a" || ext === ".mp3" || ext === ".wav") {
    render = `<div><audio controls src="docs/${d.id}${esc(d.ext)}" style="width:100%"></audio></div>`;
  } else if (d.has_text) {
    render = `<div><pre data-textdoc="${d.id}">Loading the text layer…</pre></div>`;
  } else {
    render = "<div class='err'>This file type cannot be rendered here; download it below.</div>";
  }
  const dl = d.ships_file
    ? `<p><a class="btn" href="docs/${d.id}${esc(d.ext)}" download>Download the original file (${fmtBytes(d.bytes)})</a></p>` : "";
  const textpane = d.has_text && ![".txt", ".md", ".html", ".htm", ".json", ".csv", ".tsv"].includes(ext)
    ? `<div><div class="sect">Text layer</div><pre data-textdoc="${d.id}">Loading the text layer…</pre></div>`
    : "<div><p class='mut'>The rendering is the document itself or its text layer, as held.</p></div>";
  shell(`<div class="card"><h2>Document viewer</h2>
<div class="kv">
<div class="k">File</div><div class="mono">${esc(d.rel_path)}</div>
<div class="k">Source</div><div class="mono">${esc(d.source_url || "Not stated")}</div>
<div class="k">Captured</div><div class="mono">${esc(d.capture_datetime || "Not stated")}</div>
<div class="k">Held form</div><div>${esc(d.kind || "file")} (${esc(d.ext || "no extension")})</div>
<div class="k">Byte size</div><div class="mono">${Number(d.bytes || 0).toLocaleString()}</div>
<div class="k">SHA 256</div><div class="mono">${esc(d.sha256 || "Not stated")}</div>
</div>${dl}
<div class="docview" style="margin-top:14px">${render}${textpane}</div></div>`,
    d.file_name || "Document", "#/opened");
  for (const pre of document.querySelectorAll("pre[data-textdoc]")) {
    fetch("doctext/" + pre.dataset.textdoc + ".txt").then(r => r.text())
      .then(t => { pre.textContent = t.slice(0, 120000); })
      .catch(() => { pre.textContent = "The text layer could not be loaded."; });
  }
}

async function pageRecords() {
  const o = await loadOpened();
  shell(`<div class="card"><h2>Records Library <span class="n">the released records of opened investigations</span></h2>
<form class="inline" id="f-docfilter"><input type="text" id="d-q" size="46" placeholder="Filter by file, title, or source">
<button type="submit">Filter</button></form>
<p class="mut" id="d-count"></p>
<table><tr><th>File</th><th>Kind</th><th>Bytes</th><th>Title</th><th></th></tr><tbody id="d-body"></tbody></table>
<p><button id="d-more" type="button">Show more</button></p></div>`, "Records Library", "#/records");
  wireDocFilter(o.case.slug, o.documents);
}

async function pageShelf(ref) {
  const u = currentUser(); if (!u) return pageSignin1();
  let found = "";
  if (ref) {
    const s = mySubs().find(x => x.reference_number === ref);
    found = s
      ? `<p>Reference <b class="mono">${esc(s.reference_number)}</b>: kind ${esc(s.kind)}, state ${esc(s.state)}, recorded ${esc((s.received_at || "").slice(0, 10))}.</p>`
      : `<p>No submission on file under reference <b class="mono">${esc(ref)}</b>.</p>`;
  }
  const mine = mySubs().map(s =>
    `<tr><td class="mono">${esc(s.reference_number)}</td><td>${esc(s.kind)}</td><td>${esc(s.state)}</td><td class="mono">${esc((s.received_at || "").slice(0, 10))}</td></tr>`).join("");
  shell(`<div class="card"><h2>Your shelf <span class="n">signed in as ${esc(u.username)}</span></h2>
<p>Submissions and listing matters you send to the newsroom intake are tracked here by reference
number and state: received, in review, answered. The shelf holds references and states only;
submission content never enters this tool. On this build the shelf lives in your browser;
references the newsroom issues travel with its replies.</p>
${found}
<form class="inline" id="f-shelf"><input type="text" id="sh-ref" value="${esc(ref || "")}" placeholder="Reference number" size="30">
<button type="submit">Look up</button></form>
${mine ? `<table><tr><th>Reference</th><th>Kind</th><th>State</th><th>Recorded</th></tr>${mine}</table>` : ""}
<p class="mut">Account: created ${esc((u.created_at || "").slice(0, 10))} ·
second factor ${u.second_factor_elected ? "elected at creation" : "not elected"} ·
public use notice last acknowledged ${esc((u.last_ack_at || "not recorded").slice(0, 10))}.</p></div>`,
    "Your Shelf", "#/shelf");
  document.getElementById("f-shelf").addEventListener("submit", e => {
    e.preventDefault();
    location.hash = "#/shelf?ref=" + encodeURIComponent(document.getElementById("sh-ref").value.trim());
  });
}

function wireShelfButtons() {
  for (const b of document.querySelectorAll("button[data-act]")) {
    b.addEventListener("click", () => {
      const subs = mySubs();
      const year = new Date().getFullYear();
      const ref = SYS_NAME + "-" + year + "-" + String(subs.length + 1).padStart(4, "0");
      subs.push({ reference_number: ref,
        kind: b.dataset.act === "shelf-doc" ? "document" : "listing matter",
        state: "Sent to intake, recorded on this shelf", received_at: new Date().toISOString() });
      save("trace_subs_v1", subs);
      b.textContent = "Recorded on your shelf as " + ref;
      b.disabled = true;
    });
  }
}

/* ------------------------------------------------ administration */
async function pageAdmin() {
  const u = currentUser();
  if (!u) return pageSignin1();
  if (!u.admin) return shell(`<div class="card"><h2>Administration</h2><p>The administrator seat on this build belongs to the first account created. This account does not hold it.</p></div>`, "Administration");
  const all = users();
  const log = signinLog();
  const lastByUser = {};
  for (const e of log) lastByUser[e.username] = e.at;
  const rows = all.map(x =>
    `<tr><td>${esc(x.name || "")}${x.picture ? ` <img class="avatar" src="${x.picture}" alt="">` : ""}</td>
<td class="mono">${esc(x.username)}</td><td>${esc(x.email || "")}</td>
<td>${x.admin ? "<b>Administrator</b>" : "User"}</td>
<td class="mono">${esc((x.created_at || "").slice(0, 10))}</td>
<td class="mono">${esc((lastByUser[x.username] || "never").slice(0, 16).replace("T", " "))}</td>
<td>${x.username === u.username ? '<span class="mut">This account</span>' : `<button data-remove="${esc(x.username)}">Remove account and end its standing</button>`}</td></tr>`).join("");
  const logrows = log.slice().reverse().map(e =>
    `<tr><td>${esc(e.name_as_entered || "")}</td><td class="mono">${esc(e.username)}</td>
<td class="mono">${esc(e.at.slice(0, 16).replace("T", " "))}</td>
<td>${e.ip ? esc(e.ip) : '<span class="mut">Not recorded on this host</span>'}</td>
<td>${e.provider ? esc(e.provider) : '<span class="mut">Not recorded on this host</span>'}</td>
<td>${e.location ? esc(e.location) : '<span class="mut">Not recorded on this host</span>'}</td>
<td>${esc(deviceName(e.user_agent || ""))} · ${esc(browserName(e.user_agent || ""))}</td></tr>`).join("");
  shell(`<div class="card"><h2>Administration <span class="n">the first sign in on this build is the administrator</span></h2>
<p>From this seat any other account can be removed and its standing ended. Accounts on this free
static build live in the visitor's own browser, so this seat governs the accounts held in this
browser; a hosted build holds them on the private side, under the same rule.</p>
<table><tr><th>Name</th><th>Username</th><th>Email</th><th>Standing</th><th>Created</th><th>Last sign in</th><th></th></tr>${rows}</table></div>
<div class="card"><h2>Sign in record <span class="n">per account: the name as entered, the times, the device and browser</span></h2>
<p class="mut">The IP address, its provider, and its rough location are gathered server side by the
beacon logger pattern the website runs, into a private log the administrator alone sees. A static
page cannot see the visitor's IP address, so on this host those three fields wait on the intake
endpoint and are stated here as not recorded rather than filled in.</p>
<table><tr><th>Name as entered</th><th>Username</th><th>Sign in time</th><th>IP address</th><th>Provider</th><th>Rough location</th><th>Device and browser</th></tr>${logrows || '<tr><td colspan="7" class="gap">No sign ins recorded yet.</td></tr>'}</table></div>`,
    "Administration", "#/admin");
  for (const b of document.querySelectorAll("button[data-remove]")) {
    b.addEventListener("click", () => {
      const name = b.dataset.remove;
      if (!confirm("Remove the account " + name + " and end its standing?")) return;
      saveUsers(users().filter(x => x.username !== name));
      pageAdmin();
    });
  }
}

/* ------------------------------------------------ router */
function parseHash() {
  const h = location.hash.replace(/^#/, "") || "/";
  const [path, qs] = h.split("?");
  const params = new URLSearchParams(qs || "");
  return { parts: path.split("/").filter(Boolean).map(decodeURIComponent), params };
}

async function route() {
  const { parts, params } = parseHash();
  const s = session();
  if (s && Date.now() - (s.last_activity || 0) > IDLE_LIMIT_MS) {
    saveSession(null);
  }
  if (s) { s.last_activity = Date.now(); saveSession(s); }
  const [a, b, c, d] = parts;
  try {
    if (!a) return await pageHome();
    if (a === "signin") return pageSignin1();
    if (a === "create") return pageCreate();
    if (a === "signout") { saveSession(null); return await pageHome(); }
    if (a === "home") return await pageHome();
    if (a === "search") return await pageSearch(params.get("q") || "", params.get("mode") || "name");
    if (a === "cases") return await pageCases(params.get("source") || "", Number(params.get("page") || 1));
    if (a === "case") return await pageAgencyCase(b);
    if (a === "opened" && !b) return await pageOpenedList();
    if (a === "opened" && b && !c) return await pageOpenedCase(b);
    if (a === "opened" && c === "persons" && !d) return await pageOpenedPersons(b);
    if (a === "opened" && c === "person") return await pageOpenedPerson(b, d);
    if (a === "opened" && c === "doc") return await pageOpenedDocument(b, d);
    if (a === "opened" && c) return await pageOpenedSimple(b, c, params.get("ev") || "");
    if (a === "records") return await pageRecords();
    if (a === "shelf") return await pageShelf(params.get("ref") || "");
    if (a === "admin") return await pageAdmin();
    return await pageHome();
  } catch (err) {
    shell(`<div class="card"><h2>Something failed to load</h2><p class="err">${esc(err.message || String(err))}</p></div>`, "Error");
  }
}
window.addEventListener("hashchange", route);
setInterval(() => {
  const s = session();
  if (s && Date.now() - (s.last_activity || 0) > IDLE_LIMIT_MS) route();
}, 30000);
route();
