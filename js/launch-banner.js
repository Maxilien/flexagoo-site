/* Launch banner at the top of the homepage. The date and cities come from
   the server (the admin sets them in the dashboard), so nothing here changes
   when the date is picked. Also remembers which QR code brought the visitor
   (?qr=school, shirt, poster or phone) for the waitlist form. */
(function () {
  const PRODUCTION_API = "https://flexago-backend.onrender.com";
  const APP_STORE = "https://apps.apple.com/us/app/flexago/id6838470136";
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  let override = null;
  try { override = isLocal && localStorage.getItem("flexagoApiOverride"); } catch (e) {}
  const API = override || PRODUCTION_API;

  const qr = new URLSearchParams(location.search).get("qr");
  if (qr && /^(school|shirt|poster|phone)$/.test(qr)) {
    try { sessionStorage.setItem("flexagoSource", qr); } catch (e) {}
  }

  const header = document.querySelector(".top-nav");
  if (!header) return;

  const t = (text) => (window.FlexagoSiteI18n ? window.FlexagoSiteI18n.translate(text) : text);
  const list = (cities) => cities.length > 1
    ? `${cities.slice(0, -1).join(", ")} ${t("and")} ${cities[cities.length - 1]}`
    : cities[0];
  // "2027-02-01" -> "Monday, February 1" in the page language.
  const longDate = (date) => {
    const [y, m, d] = date.split("-").map(Number);
    const lang = document.documentElement.lang || "en";
    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
  };

  function render(info) {
    const cities = info.cities && info.cities.length ? info.cities : ["Austin", "Houston", "San Antonio", "Dallas–Fort Worth"];
    let lead;
    if (info.live) lead = `${t("Now live in")} ${list(cities)}.`;
    else if (info.date) lead = `${t("Launching in")} ${list(cities)} ${t("on")} ${longDate(info.date)}.`;
    else lead = `${t("Launching soon in")} ${list(cities)}.`;
    const action = info.live ? t("Get the app") : t("Sign up now as a founding traveler.");

    let bar = document.getElementById("launchBanner");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "launchBanner";
      bar.className = "launch-banner";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Launch");
      header.parentNode.insertBefore(bar, header);
    }
    bar.innerHTML = `<span class="launch-banner-dot" aria-hidden="true"></span>
      <span class="launch-banner-text"></span>
      <a class="launch-banner-link" href="${APP_STORE}"></a>`;
    bar.querySelector(".launch-banner-text").textContent = lead;
    bar.querySelector(".launch-banner-link").textContent = action;
  }

  let info = { date: null, cities: null, live: false };
  render(info);
  fetch(`${API}/api/launch`)
    .then((res) => res.json())
    .then((json) => { if (json && json.success) { info = json.data; render(info); } })
    .catch(() => {});
  // Re-render in the new language when the visitor switches.
  document.addEventListener("flexago:language", () => render(info));
})();
