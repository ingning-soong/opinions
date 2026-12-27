(() => {
  let src = n => "../img/" + n + ".jpg";
  let forced = {}, onDraw = () => {};
  const qs = new URLSearchParams(location.search);
  const ids = { pid: qs.get("PROLIFIC_PID") || "", study: qs.get("STUDY_ID") || "", session: qs.get("SESSION_ID") || "" };
  const KEY = "f_" + FORM.key + "_" + ids.pid;
  const main = document.querySelector("main"), bar = document.querySelector("#bar i");
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newId = () => crypto.randomUUID ? crypto.randomUUID()
    : [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, "0")).join("");
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function fresh() {
    const s = { id: newId(), ids, order: forced.order || shuffle(FORM.parts.map(p => p.id)), pic: {}, mix: {}, ans: {}, view: {}, at: 0, end: "",
      t0: new Date().toISOString(), t1: "", dev: matchMedia("(pointer:coarse)").matches && Math.min(screen.width, screen.height) < 600 ? "phone" : "computer" };
    for (const p of FORM.parts) {
      s.pic[p.id] = (forced.pic && forced.pic[p.id]) || p.pics[rnd(p.pics.length)];
      if (p.mix) s.mix[p.id] = shuffle([...Array(p.mix).keys()]);
    }
    return s;
  }
  function build() {
    const out = [CONSENT, AGE];
    for (const id of st.order) {
      const p = FORM.parts.find(x => x.id === id);
      const pages = p.mix ? [...st.mix[id].map(i => p.pages[i]), ...p.pages.slice(p.mix)] : p.pages;
      const names = p.names && p.names[st.pic[id]];
      out.push({ text: [READ, p.text] }, { text: [LOOK], pic: st.pic[id], wide: p.wide });
      out.push(...pages.map(g => names ? { ...g, names } : g));
    }
    return out.concat(FORM.last);
  }

  let st, pages, warned, seen = 0;
  function begin(s) {
    st = s || fresh(); pages = build(); save();
    for (const p of FORM.parts) { const i = new Image(); i.src = src(st.pic[p.id]); }
    draw();
  }

  function field(q, names) {
    const f = el("fieldset"); f.dataset.c = q.c;
    const text = q.t && q.t.replace(/\{(\d)\}/g, (_, i) => names[i]);
    if (text) f.append(el("legend", "", text)); else f.setAttribute("aria-label", q.s[0] + " to " + q.s[1]);
    const add = (box, value, label, multi) => {
      const l = el("label", multi === undefined ? "" : "opt"), i = el("input"), t = el("span", "", label);
      i.type = multi ? "checkbox" : "radio"; i.name = q.c; i.value = value;
      const a = st.ans[q.c];
      i.checked = multi ? (a || []).includes(value) : a === value;
      i.onchange = () => {
        if (multi) {
          const all = [...f.querySelectorAll("input")];
          if (i.checked) all.forEach(o => { if (o !== i && (label === DK || +o.value === q.m.length)) o.checked = false; });
          const v = all.filter(o => o.checked).map(o => +o.value);
          if (v.length) st.ans[q.c] = v; else delete st.ans[q.c];
        } else st.ans[q.c] = value;
        f.classList.remove("blank"); save();
      };
      l.append(i, t); box.append(l); return i;
    };
    if (q.s) {
      const row = el("div", "scale");
      for (let v = 1; v <= 7; v++) add(row, v, v).setAttribute("aria-label", v === 1 ? "1, " + q.s[0] : v === 7 ? "7, " + q.s[1] : v === 4 && q.s[2] ? "4, " + q.s[2] : v);
      const e = el("div", q.t ? "ends" : "ends pair"); e.append(el("span", "", q.s[0]), el("span", "", q.s[2] || ""), el("span", "", q.s[1]));
      f.append(row, e);
    } else (q.o || q.m).forEach((x, i) => add(f, i + 1, x, !!q.m));
    return f;
  }

  const ENDS = {
    done: "Thank you for taking part in this study.",
    declined: "You have chosen not to take part. Thank you for your time.",
    age: "Thank you for your interest. This study is open only to adults aged 18 or older."
  };
  let sending = false, wake = null;
  const guard = e => { e.preventDefault(); e.returnValue = ""; };
  const wait = ms => new Promise(r => { const t = setTimeout(r, ms); wake = () => { clearTimeout(t); r(); }; });
  async function post(body) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 45000);
    try {
      const r = await fetch(FORM.post, { method: "POST", body: JSON.stringify(body), signal: stop.signal, credentials: "omit" });
      const d = JSON.parse(await r.text());
      return d && d.ok === true && d.id === body.id ? d : null;
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  function leave() {
    main.replaceChildren(el("p", "stem", ENDS[st.end]));
    if (/^https:\/\/app\.prolific\.com\//.test(st.url || "")) {
      const a = el("a", "next", "Return to Prolific"); a.href = st.url; main.append(a);
      location.replace(st.url);
    }
  }
  async function finish() {
    if (!FORM.post || st.sent) return leave();
    if (sending) return;
    sending = true;
    const mine = st, done = st.end === "done";
    const { url, sent, at, ...all } = st;
    const body = done ? { f: FORM.key, ...all } : { f: FORM.key, id: st.id, stop: 1 };
    const msg = el("p", "stem", done ? "Saving your answers. Please keep this page open." : ENDS[st.end]);
    msg.setAttribute("role", "status"); main.append(msg);
    const b = el("button", "next", "Try again"); b.type = "button"; b.onclick = () => wake && wake();
    if (done) addEventListener("beforeunload", guard);
    for (let n = 0; ; n++) {
      const d = await post(body);
      if (d) {
        mine.sent = true; mine.url = d.url || ""; if (done) mine.ans = {};
        save(); break;
      }
      if (n === 4) {
        if (done) msg.textContent = "Your answers have not been saved yet. They are still kept on this page. Please check your internet connection and keep this page open. You can also select the button below.";
        main.append(b);
      }
      await wait(Math.min(60000, 2000 * 2 ** n) * (0.5 + Math.random()));
    }
    removeEventListener("beforeunload", guard); sending = false;
    leave();
  }
  addEventListener("online", () => wake && wake());

  function draw() {
    main.replaceChildren(); warned = false; scrollTo(0, 0);
    bar.style.width = (st.end ? 100 : 100 * st.at / pages.length) + "%";
    if (st.end) { finish(); main.focus(); onDraw(); return; }
    const g = pages[st.at];
    (g.text || []).forEach(x => main.append(el("p", "", x)));
    if (g.pic) {
      const i = el("img", "pic"); i.alt = "Menu item"; i.style.width = innerWidth > 560 ? g.wide + "px" : "";
      i.src = src(g.pic); main.append(i); seen = Date.now();
    }
    if (g.stem) main.append(el("p", "stem", g.stem));
    (g.items || []).forEach(q => main.append(field(q, g.names)));
    const n = el("p", "note"); n.setAttribute("role", "status");
    const b = el("button", "next", st.at === pages.length - 1 ? "Submit" : "Next"); b.type = "button"; b.onclick = () => next();
    main.append(n, b); main.focus({ preventScroll: true }); onDraw();
  }
  function next(skip) {
    const g = pages[st.at];
    const empty = (g.items || []).filter(q => st.ans[q.c] === undefined);
    if (empty.length && !skip && (g.must || !warned)) {
      warned = true;
      empty.forEach(q => main.querySelector('[data-c="' + q.c + '"]').classList.add("blank"));
      main.querySelector(".note").textContent = g.must ? "Please choose an answer to continue."
        : empty.length === 1 ? "One question on this page has no answer. You can answer it, or select the button again to continue without answering."
        : empty.length + " questions on this page have no answer. You can answer them, or select the button again to continue without answering.";
      return;
    }
    if (g.pic) st.view[g.pic] = (st.view[g.pic] || 0) + Date.now() - seen;
    if (g.stop && st.ans[g.stop[0]] === g.stop[1]) st.end = g.stop[2];
    else if (++st.at >= pages.length) st.end = "done";
    if (st.end) st.t1 = new Date().toISOString();
    save(); draw();
  }
  /*HOOK*/
  begin(load());
})();
