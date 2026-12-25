import { books, open, order } from "./books.js";

const $ = (s, el = document) => el.querySelector(s);
const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids); return el; };
const naira = (n) => "₦" + n.toLocaleString("en-NG");
const slug = (t) => t.toLowerCase().replace(/[’'!?.,]/g, "").normalize("NFD").replace(/[^a-z0-9]+/g, "-");
const plainText = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’'!]/g, "");
const shelf = new Map(books.map((b) => [slug(b.title), b]));

const coverOf = (b) => typeof b.cover === "string" ? b.cover
  : `https://covers.openlibrary.org/b/${b.cover ? `id/${b.cover}` : `isbn/${b.isbn}`}-L.jpg${b.cover ? "" : "?default=false"}`;

/* A book: its title on a plain cover until the picture arrives, and for good if it never does. */
function volume(b, eager) {
  const plain = make("span", { className: "plain" }, b.title, make("small", { textContent: b.author }));
  const vol = make("span", { className: "vol in" }, plain, make("i"));
  const img = make("img", { alt: "", decoding: "async", loading: eager ? "eager" : "lazy" });
  img.style.cssText = "position:absolute;inset:0;opacity:0";
  img.onload = () => { if (img.naturalWidth < 20) return img.remove(); img.style.cssText = ""; plain.remove(); vol.style.setProperty("--pic", `url("${img.src}")`); };
  img.onerror = () => img.remove();
  img.src = coverOf(b);
  vol.prepend(img);
  return vol;
}

/* The shelf */
const list = $("[data-books]");
const cards = [...shelf].map(([id, b], i) => {
  const art = make("span", { className: "art" }, volume(b, i < 5));
  const card = make("li", {}, make("a", { href: "#" + id }, art, make("b", { textContent: b.title }),
    make("small", {}, make("span", { textContent: b.author }), ...(open ? [make("span", { textContent: b.soldOut ? "Sold out" : naira(b.price) })] : []))));
  card.dataset.words = plainText(b.title + " " + b.author);
  card.dataset.kind = b.kind;
  return card;
});
list.append(...cards);

let kind = "All";
const look = $("[data-look]"), none = $("[data-none]");
function sift() {
  const words = plainText(look.value.trim());
  let left = 0;
  for (const c of cards) { c.hidden = !((kind === "All" || c.dataset.kind === kind) && c.dataset.words.includes(words)); if (!c.hidden) left++; }
  none.hidden = left > 0;
  none.textContent = left ? "" : "We don’t have that one.";
}
look.addEventListener("input", () => { if (look.value && kind !== "All") choose("All"); sift(); });
const kinds = ["All", ...new Set(books.map((b) => b.kind))].map((k) => {
  const btn = make("button", { type: "button", textContent: k, onclick: () => { look.value = ""; choose(k); sift(); } });
  btn.setAttribute("aria-pressed", k === kind);
  return btn;
});
function choose(k) { kind = k; for (const b of kinds) b.setAttribute("aria-pressed", b.textContent === k); }
$("[data-kinds]").append(...kinds);

/* The basket lives in this browser: { "deep-work": 2 } */
const KEY = "squared-basket";
let basket = {};
try { for (const [id, n] of Object.entries(JSON.parse(localStorage.getItem(KEY)) || {})) if (shelf.has(id) && !shelf.get(id).soldOut && n > 0) basket[id] = Math.min(20, Math.floor(n)); } catch {}
const count = $("[data-count]"), basketBox = $("[data-basket]"), lines = $("[data-lines]"), orderLink = $("[data-order]"), copy = $("[data-copy]");
let orderText = "";

function put(id, n) {
  if (n > 0) basket[id] = Math.min(20, n); else delete basket[id];
  try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch {}
  drawBasket();
}
function drawBasket() {
  const picked = Object.entries(basket).map(([id, n]) => ({ id, n, b: shelf.get(id) }));
  const many = picked.reduce((s, p) => s + p.n, 0), total = picked.reduce((s, p) => s + p.n * p.b.price, 0);
  count.hidden = !many; count.textContent = many;
  $("[data-open-basket]").setAttribute("aria-label", many ? `Basket, ${many} ${many === 1 ? "book" : "books"}` : "Basket, empty");
  lines.hidden = $("[data-pay]").hidden = !many; $("[data-empty]").hidden = !!many;
  /* Keep each line in place while its number changes, so the buttons keep focus. */
  for (const li of [...lines.children]) if (!basket[li.dataset.id]) li.remove();
  for (const { id, n, b } of picked) {
    let li = [...lines.children].find((l) => l.dataset.id === id);
    if (!li) {
      const pic = make("img", { alt: "", src: coverOf(b) });
      pic.onerror = () => pic.replaceWith(make("span", { className: "plain" }));
      const step = (by, name) => { const s = make("button", { type: "button", textContent: by > 0 ? "+" : "−", onclick: () => { put(id, (basket[id] || 0) + by); if (!basket[id]) $("[data-close]", basketBox).focus(); } }); s.setAttribute("aria-label", `${name} ${b.title}`); return s; };
      li = make("li", {}, pic, make("b", { textContent: b.title }), make("span"), make("div", { className: "step" }, step(-1, "One less of"), make("output"), step(1, "One more of")));
      li.dataset.id = id;
      lines.append(li);
    }
    $("span:not(.plain)", li).textContent = naira(n * b.price);
    $("output", li).textContent = n;
  }
  $("[data-sum]").textContent = naira(total);
  orderText = `Hi Squared, I’d like to order:\n\n${picked.map((p) => `${p.n} × ${p.b.title}, ${naira(p.n * p.b.price)}`).join("\n")}\n\nBooks: ${naira(total)}\n\nMy name:\nPhone number:\nDelivery address:\n`;
  const text = encodeURIComponent(orderText.replace(/\n/g, order.whatsapp ? "\n" : "\r\n"));
  orderLink.textContent = order.whatsapp ? "Order on WhatsApp" : "Order by email";
  orderLink.href = order.whatsapp ? `https://wa.me/${order.whatsapp}?text=${text}` : `mailto:${order.email}?subject=${encodeURIComponent("Book order")}&body=${text}`;
  copy.textContent = "Copy the order";
}
copy.onclick = async () => {
  try { await navigator.clipboard.writeText(`To: ${order.whatsapp ? "+" + order.whatsapp : order.email}\n\n${orderText}`); copy.textContent = "Copied"; }
  catch { copy.textContent = `Send it to ${order.email}`; }
};
$("[data-open-basket]").onclick = () => basketBox.showModal();

/* One book. Its address is /bookshop#deep-work, so it can be shared and Back closes it. */
const one = $("[data-one]"), stage = $("[data-stage]"), add = $("[data-add]");
let current = "", cameFromShelf = false;
function drawAdd() {
  const b = shelf.get(current);
  add.disabled = !!b.soldOut;
  add.textContent = b.soldOut ? "Sold out" : basket[current] ? "Open basket" : "Add to basket";
}
function follow() {
  const id = decodeURIComponent(location.hash.slice(1)), b = shelf.get(id);
  if (!b) { if (one.open) one.close(); return; }
  current = id;
  stage.replaceChildren(volume(b, true));
  stage.firstChild.style.setProperty("--turn", "-22deg");
  $("h2", one).textContent = b.title; $(".by", one).textContent = b.author; $(".about", one).textContent = b.about || ""; if (open) { $(".cost", one).textContent = naira(b.price); drawAdd(); }
  if (!one.open) one.showModal();
  one.scrollTop = 0;
}
list.addEventListener("click", (e) => { if (e.target.closest("a")) cameFromShelf = true; });
addEventListener("hashchange", follow);
one.addEventListener("close", () => {
  if (!shelf.has(decodeURIComponent(location.hash.slice(1)))) return;
  if (cameFromShelf) { cameFromShelf = false; history.back(); } else history.replaceState(null, "", location.pathname + location.search);
});
add.onclick = () => {
  if (basket[current]) { one.close(); basketBox.showModal(); return; }
  put(current, 1); drawAdd();
  count.classList.remove("pop"); void count.offsetWidth; count.classList.add("pop");
};

/* Turn the book by dragging it. */
let from = null;
stage.addEventListener("pointerdown", (e) => { const v = stage.firstChild; from = { x: e.clientX, turn: parseFloat(v.style.getPropertyValue("--turn")) }; v.classList.add("held"); stage.setPointerCapture(e.pointerId); });
stage.addEventListener("pointermove", (e) => { if (from) stage.firstChild.style.setProperty("--turn", Math.max(-62, Math.min(62, from.turn + (e.clientX - from.x) * .45)) + "deg"); });
for (const t of ["pointerup", "pointercancel"]) stage.addEventListener(t, () => { from = null; stage.firstChild?.classList.remove("held"); });

for (const d of [one, basketBox]) {
  $("[data-close]", d).onclick = () => d.close();
  d.addEventListener("click", (e) => { if (e.target !== d) return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); });
}
addEventListener("storage", (e) => { if (e.key === KEY) { try { basket = Object.fromEntries(Object.entries(JSON.parse(e.newValue) || {}).filter(([id]) => shelf.has(id))); } catch { basket = {}; } if (open) { drawBasket(); if (one.open) drawAdd(); } } });

if (open) {
  for (const s of ["[data-open-basket]", ".cost", "[data-add]"]) $(s).hidden = false;
  $("[data-join]").hidden = true;
  $("[data-line]").textContent = "Books worth finishing.";
  drawBasket();
}
follow();

/* The analytics question waits until they've looked around. */
const ask = () => { if (scrollY > 500 || document.documentElement.scrollHeight - innerHeight < 500) { document.body.classList.add("ask"); removeEventListener("scroll", ask); } };
addEventListener("scroll", ask, { passive: true });
$("footer").addEventListener("click", () => document.body.classList.add("ask"));
import("/analytics.js").catch(() => {});
