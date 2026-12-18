const selected = [
  ["mix", "English", "4:5", "00:05"],
  ["anchor", "German", "1:1", "00:06"],
  ["lifestyle", "English", "4:5", "00:06"],
  ["interview", "English", "4:5", "00:10"],
  ["night", "German", "1:1", "00:11"],
  ["story", "English", "4:5", "00:06"],
  ["study", "German", "1:1", "00:10"],
  ["neon", "English", "4:5", "00:07"],
  ["studio", "Norwegian", "4:5", "00:12"],
  ["citrus", "French", "1:1", "00:09"],
  ["talk", "English", "1:1", "00:07"],
  ["spoon", "English", "4:5", "00:10"],
  ["portrait", "Norwegian", "4:5", "00:11"],
  ["water", "German", "4:5", "00:10"],
  ["routine", "French", "1:1", "00:10"],
  ["pour", "French", "1:1", "00:07"],
  ["flow", "English", "1:1", "00:13"],
  ["coffee", "German", "4:5", "00:08"],
  ["gym", "German", "4:5", "00:06"],
].map(([id, language, ratio, time], i) => ({
  id,
  language,
  ratio,
  time,
  index: i,
}));
const reel = { id: "showreel", time: "00:24" };
const $ = (s) => document.querySelector(s);
const gallery = $("#gallery"),
  modal = $("#player"),
  player = $(".screen video");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const languageMenu = $(".languages");
const languageKey = "meep000-language";
const localizedText = Array.from(
  document.querySelectorAll("[data-ru]"),
  (el) => ({
    el,
    en: el.textContent.trim(),
    ru: el.dataset.ru,
  }),
);
const localizedLabels = Array.from(
  document.querySelectorAll("[data-ru-label]"),
  (el) => ({
    el,
    en: el.getAttribute("aria-label"),
    ru: el.dataset.ruLabel,
  }),
);
const russianNames = {
  English: "Английский",
  German: "Немецкий",
  French: "Французский",
  Norwegian: "Норвежский",
};
function initialLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "ru" || requested === "en") return requested;
  try {
    return localStorage.getItem(languageKey) === "ru" ? "ru" : "en";
  } catch {
    return "en";
  }
}
let language = initialLanguage();
const languageName = (p) =>
  language === "ru" ? russianNames[p.language] : p.language;
function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;
  localizedText.forEach((item) => {
    item.el.textContent = item[lang];
  });
  localizedLabels.forEach((item) =>
    item.el.setAttribute("aria-label", item[lang]),
  );
  languageMenu.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.lang === lang));
  });
  selected.forEach((p) => {
    const button = gallery.children[p.index];
    const label = lang === "ru" ? "Смотреть видео" : "Play video";
    button.setAttribute(
      "aria-label",
      [label + " " + (p.index + 1), languageName(p), p.time].join(", "),
    );
    button.querySelector(".meta").textContent = languageName(p);
  });
}
languageMenu.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.lang);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      /* The switch also works with browser storage disabled. */
    }
    if (location.protocol === "https:" || location.protocol === "http:") {
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      history.replaceState(history.state, "", url);
    }
  });
});
let current = reel;
const videoPath = (id) => "media/" + id + ".mp4";
const canPreview = () => !reduce.matches && !navigator.connection?.saveData;
let hoverCard;
function stopHover() {
  if (!hoverCard) return;
  const v = hoverCard.querySelector("video");
  hoverCard.classList.remove("on");
  if (v) {
    v.pause();
    v.removeAttribute("src");
    v.load();
    v.remove();
  }
  hoverCard = null;
}
function preview(art, src) {
  stopHover();
  if (!canPreview() || modal.open) return;
  const v = document.createElement("video");
  hoverCard = art;
  v.muted = true;
  v.playsInline = true;
  v.setAttribute("aria-hidden", "true");
  v.onplaying = () => {
    if (hoverCard === art) art.classList.add("on");
  };
  v.onended = () => {
    if (hoverCard === art) stopHover();
  };
  art.append(v);
  v.src = src;
  v.play().catch(() => {
    if (v.parentElement) stopHover();
  });
}
function render() {
  selected.forEach((p) => {
    const button = document.createElement("button");
    button.className = "piece";
    button.innerHTML =
      '<span class="art"><img src="media/thumb-' +
      p.id +
      '.jpg" alt=""><span class="play"><svg aria-hidden="true"><use href="#play"/></svg></span><span class="meta"></span><span class="duration">' +
      p.time +
      "</span></span>";
    let delay;
    button.addEventListener("pointerenter", (ev) => {
      if (ev.pointerType === "mouse")
        delay = setTimeout(
          () => preview(button.querySelector(".art"), videoPath(p.id)),
          300,
        );
    });
    function cancel() {
      clearTimeout(delay);
      if (hoverCard?.parentElement === button) stopHover();
    }
    button.addEventListener("pointerleave", cancel);
    button.addEventListener("click", () => {
      cancel();
      openPlayer(p);
    });
    gallery.append(button);
  });
}
render();
setLanguage(language);
languageMenu.hidden = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopHover();
    if (modal.open) player.pause();
  }
});
function openPlayer(p) {
  stopHover();
  current = p;
  modal.classList.toggle("wide", p === reel);
  $(".fail").hidden = true;
  $(".step").hidden = p === reel;
  $("#title").textContent =
    p === reel
      ? language === "ru"
        ? "Meep000 — Шоурил"
        : "Meep000 — Showreel"
      : languageName(p) + " · " + p.ratio + " · " + p.time;
  $("#format").textContent =
    p === reel
      ? "00:24"
      : String(p.index + 1).padStart(2, "0") + " / " + selected.length;
  if (!modal.open) modal.showModal();
  player.poster =
    p === reel ? "media/reel.jpg" : "media/thumb-" + p.id + ".jpg";
  player.src = videoPath(p.id);
  $("#direct").href = player.src;
  player.play().catch(() => {});
}
function step(n) {
  if (current !== reel)
    openPlayer(
      selected[
        (selected.indexOf(current) + n + selected.length) % selected.length
      ],
    );
}
$("#next").onclick = () => step(1);
$("#prev").onclick = () => step(-1);
modal.addEventListener("keydown", (e) => {
  if (e.target === player) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
$("#retry").onclick = () => openPlayer(current);
player.addEventListener("error", () => {
  if (modal.open && player.hasAttribute("src")) $(".fail").hidden = false;
});
$("#dismiss").onclick = () => modal.close();
modal.addEventListener("click", (e) => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    modal.close();
});
modal.addEventListener("close", () => {
  player.pause();
  player.removeAttribute("src");
  player.load();
});
document.querySelectorAll("[data-open]").forEach(
  (a) =>
    (a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openPlayer(reel);
    }),
);

// Keep the videos close to the introduction on small screens.
const compactIntro = matchMedia("(max-width: 960px)");
const toggle = $(".tools-toggle");
const toolkit = $("#toolkit");
function syncTools() {
  toggle.hidden = !compactIntro.matches;
  toolkit.hidden =
    compactIntro.matches && toggle.getAttribute("aria-expanded") !== "true";
}
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", String(toolkit.hidden));
  syncTools();
});
compactIntro.addEventListener("change", syncTools);
syncTools();
