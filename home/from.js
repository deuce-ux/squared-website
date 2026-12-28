/* Keeps who sent someone (?utm_campaign=effiong) on the Join button, so their application says it. */
let from = new URLSearchParams(location.search).get("utm_campaign") || "";
try { if (from) sessionStorage.setItem("from", from); else from = sessionStorage.getItem("from") || ""; } catch { /* Private browsing. */ }
if (/^[a-z0-9][a-z0-9_-]{0,39}$/i.test(from)) document.querySelectorAll('a[href^="https://app.squared.ng/signup"], a[href^="https://app.squared.ng/auth"]').forEach((a) => {
  const to = new URL(a.href);
  to.searchParams.set("from", from.toLowerCase());
  a.href = to.href;
});
