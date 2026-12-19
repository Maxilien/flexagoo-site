/* One footer for every page. Put <footer id="siteFooter"></footer> where it
   belongs and load this script right after it (before site-i18n.js, so the
   new text gets translated). */
(function () {
  const footer = document.getElementById("siteFooter");
  if (!footer) return;

  const PRODUCTION_API = "https://flexago-backend.onrender.com";
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  let override = null;
  try { override = isLocal && localStorage.getItem("flexagoApiOverride"); } catch (e) {}
  const API = override || PRODUCTION_API;

  // Section links scroll on the homepage and go back to it from other pages.
  const onHome = Boolean(document.getElementById("how"));
  const home = (hash) => (onHome ? hash : `/${hash}`);
  const APP = "https://app.getflexago.com";

  const column = (title, links) => `
    <nav class="site-footer-col" aria-label="${title}">
      <h3>${title}</h3>
      <ul>${links.map(([text, href]) => `<li><a href="${href}">${text}</a></li>`).join("")}</ul>
    </nav>`;

  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="site-footer-inner">
      <section class="site-footer-waitlist" aria-labelledby="waitlistTitle">
        <div>
          <p class="site-footer-badge"><span aria-hidden="true">●</span> <span>Launching first in Texas</span></p>
          <h2 id="waitlistTitle">Get notified at launch</h2>
          <p>Anywhere in the world: leave your email and we'll tell you when FlexaGo launches and when it reaches your city.</p>
        </div>
        <form id="waitlistForm" class="site-footer-form" novalidate>
          <label class="sr-only" for="waitlistEmail">Email address</label>
          <input id="waitlistEmail" type="email" autocomplete="email" required maxlength="254" placeholder="Email address" />
          <label class="sr-only" for="waitlistCountry">Country</label>
          <select id="waitlistCountry" autocomplete="country" required>
            <option value="">Country</option>
          </select>
          <label class="sr-only" for="waitlistUsState">State</label>
          <select id="waitlistUsState" autocomplete="address-level1" hidden>
            <option value="">State</option>
          </select>
          <label class="sr-only" for="waitlistState">State / province</label>
          <input id="waitlistState" autocomplete="address-level1" maxlength="80" placeholder="State / province" />
          <label class="sr-only" for="waitlistRole">I want to</label>
          <select id="waitlistRole">
            <option value="both">Send and travel</option>
            <option value="sender">Send packages</option>
            <option value="traveler">Travel and earn</option>
          </select>
          <button type="submit">Notify me</button>
          <p id="waitlistMessage" class="site-footer-message" role="status" aria-live="polite"></p>
        </form>
      </section>

      <div class="site-footer-grid">
        <div class="site-footer-brand">
          <a href="/" class="site-footer-logo">
            <img src="/img/flexago-logo-new.png" alt="" width="32" height="32" />
            <span>FlexaGo</span>
          </a>
          <p>Logistics marketplace for travelers & senders</p>
          <a class="store-badge" href="https://apps.apple.com/us/app/flexago/id6838470136" target="_blank" rel="noopener" data-store="ios-footer" aria-label="Download FlexaGo on the App Store"><svg class="store-badge-logo" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg><span class="store-badge-text"><small>Download on the</small><strong>App Store</strong></span></a>
        </div>
        ${column("Send a package", [
          ["How it works", home("#how")],
          ["Why FlexaGo", home("#features")],
          ["For senders", home("#sender-section")],
          ["Create a delivery", `${APP}/signup`]
        ])}
        ${column("Drive and earn", [
          ["For travelers", home("#traveler-section")],
          ["Become a traveler", `${APP}/signup`],
          ["Log in", `${APP}/login`],
          ["Download for iPhone", "https://apps.apple.com/us/app/flexago/id6838470136"]
        ])}
        ${column("Company", [
          ["About", home("#about")],
          ["Contact", "mailto:support@flexagoo.com"],
          ["Privacy", "/privacy.html"],
          ["Terms", "/terms.html"],
          ["Delete account", "/delete-account.html"]
        ])}
      </div>

      <ul class="site-footer-trust">
        <li><span aria-hidden="true">✓</span> <span>Every member verifies their identity</span></li>
        <li><span aria-hidden="true">✓</span> <span>Travelers pass a background check</span></li>
        <li><span aria-hidden="true">✓</span> <span>Travelers are paid after delivery is confirmed</span></li>
      </ul>

      <div class="site-footer-bottom">
        <div class="site-footer-meta">
          <label class="site-footer-lang">
            <span class="sr-only">Language</span>
            <select id="footerLanguage" class="lang-select">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="ht">Kreyòl</option>
              <option value="zh">中文</option>
              <option value="pt">Português</option>
            </select>
          </label>
          <span id="footerLocation" class="site-footer-location" hidden></span>
          <button type="button" id="privacyChoicesOpen" class="site-footer-choices">Your privacy choices</button>
        </div>
        <p class="site-footer-copy">© ${new Date().getFullYear()} Flexago LLC. All rights reserved. Patent pending. Formerly flexagoo.com.${onHome ? '<span class="site-footer-credit">Homepage videos created with Grok</span>' : ""}</p>
      </div>
    </div>

    <dialog id="privacyChoices" class="privacy-choices" aria-labelledby="privacyChoicesTitle">
      <h2 id="privacyChoicesTitle">Your privacy choices</h2>
      <p>Our website uses the Meta Pixel and Google's advertising tags to measure our ads and to show FlexaGo ads to people who visited. They never receive your name, email, phone number, ID or delivery details.</p>
      <label class="privacy-choices-toggle">
        <input type="checkbox" id="adToolsAllowed" />
        <span>Allow advertising tools in this browser</span>
      </label>
      <p id="privacyChoicesGpc" class="privacy-choices-note" hidden>Your browser sends a Global Privacy Control signal, so advertising tools stay off.</p>
      <p id="privacyChoicesSaved" class="privacy-choices-note" role="status" aria-live="polite"></p>
      <p><a href="/privacy.html#website">Read section 8 of our Privacy Policy</a></p>
      <div class="privacy-choices-actions">
        <button type="button" id="privacyChoicesClose" class="secondary">Close</button>
        <button type="button" id="privacyChoicesSave">Save</button>
      </div>
    </dialog>`;

  // Pages without the translation script still get a working selector:
  // it remembers the choice for the homepage.
  if (!document.querySelector('script[src*="site-i18n"]')) {
    const select = footer.querySelector("#footerLanguage");
    try { select.value = localStorage.getItem("preferredLanguage") || "en"; } catch (e) {}
    select.addEventListener("change", () => {
      try { localStorage.setItem("preferredLanguage", select.value); } catch (e) {}
    });
  }

  // "Your privacy choices": turn the website's advertising tools (js/ad-tags.js) on or off.
  const choices = footer.querySelector("#privacyChoices");
  const allowed = footer.querySelector("#adToolsAllowed");
  const gpcNote = footer.querySelector("#privacyChoicesGpc");
  const saved = footer.querySelector("#privacyChoicesSaved");
  const ads = () => window.FlexagoAds;

  footer.querySelector("#privacyChoicesOpen").addEventListener("click", () => {
    const gpc = Boolean(ads() && ads().gpc);
    allowed.checked = Boolean(ads() && ads().allowed);
    allowed.disabled = gpc;
    gpcNote.hidden = !gpc;
    saved.textContent = "";
    if (choices.showModal) choices.showModal(); else choices.setAttribute("open", "");
  });
  const closeChoices = () => (choices.close ? choices.close() : choices.removeAttribute("open"));
  footer.querySelector("#privacyChoicesClose").addEventListener("click", closeChoices);
  footer.querySelector("#privacyChoicesSave").addEventListener("click", () => {
    if (ads() && !ads().gpc) ads().setAllowed(allowed.checked);
    saved.textContent = window.FlexagoSiteI18n ? window.FlexagoSiteI18n.translate("Saved.") : "Saved.";
  });

  const form = footer.querySelector("#waitlistForm");
  const email = footer.querySelector("#waitlistEmail");
  const country = footer.querySelector("#waitlistCountry");
  const usState = footer.querySelector("#waitlistUsState");
  const stateText = footer.querySelector("#waitlistState");
  const role = footer.querySelector("#waitlistRole");
  const message = footer.querySelector("#waitlistMessage");
  const button = form.querySelector("button");
  const t = (text) => (window.FlexagoSiteI18n ? window.FlexagoSiteI18n.translate(text) : text);

  const say = (text, kind) => {
    message.textContent = t(text);
    message.className = `site-footer-message ${kind || ""}`;
  };

  // The site translator skips <option> text, so the role choices translate here.
  const roleLabels = [...role.options].map((option) => option.textContent);
  const translateRoles = () => [...role.options].forEach((option, i) => { option.textContent = t(roleLabels[i]); });
  document.addEventListener("flexago:language", translateRoles);

  // Country list, named in the page language and sorted. US visitors pick
  // from a state list; everyone else types their state or province.
  const COUNTRIES = ("AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ " +
    "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
    "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP " +
    "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ " +
    "NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW " +
    "SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ " +
    "UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW").split(" ");
  const US_STATES = ["AL Alabama", "AK Alaska", "AZ Arizona", "AR Arkansas", "CA California", "CO Colorado", "CT Connecticut",
    "DE Delaware", "DC District of Columbia", "FL Florida", "GA Georgia", "HI Hawaii", "ID Idaho", "IL Illinois", "IN Indiana",
    "IA Iowa", "KS Kansas", "KY Kentucky", "LA Louisiana", "ME Maine", "MD Maryland", "MA Massachusetts", "MI Michigan",
    "MN Minnesota", "MS Mississippi", "MO Missouri", "MT Montana", "NE Nebraska", "NV Nevada", "NH New Hampshire",
    "NJ New Jersey", "NM New Mexico", "NY New York", "NC North Carolina", "ND North Dakota", "OH Ohio", "OK Oklahoma",
    "OR Oregon", "PA Pennsylvania", "RI Rhode Island", "SC South Carolina", "SD South Dakota", "TN Tennessee", "TX Texas",
    "UT Utah", "VT Vermont", "VA Virginia", "WA Washington", "WV West Virginia", "WI Wisconsin", "WY Wyoming"];

  US_STATES.forEach((entry) => {
    const option = document.createElement("option");
    option.value = entry.slice(3);
    option.textContent = entry.slice(3);
    usState.appendChild(option);
  });

  const showStateField = () => {
    const isUs = country.value === "US";
    usState.hidden = !isUs;
    stateText.hidden = isUs;
  };

  const fillCountries = () => {
    const lang = document.documentElement.lang || "en";
    let names;
    try { names = new Intl.DisplayNames([lang, "en"], { type: "region" }); } catch (e) { names = null; }
    const chosen = country.value;
    country.options[0].textContent = t("Country");
    usState.options[0].textContent = t("State");
    [...country.options].slice(1).forEach((option) => option.remove());
    COUNTRIES
      .map((code) => ({ code, name: (names && names.of(code)) || code }))
      .sort((a, b) => a.name.localeCompare(b.name, lang))
      .forEach(({ code, name }) => {
        const option = document.createElement("option");
        option.value = code;
        option.textContent = name;
        country.appendChild(option);
      });
    country.value = chosen;
  };

  // Guess the country from the browser (en-US -> US); the visitor can change it.
  const guessCountry = () => {
    const tag = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    const region = (tag.split("-")[1] || "").toUpperCase();
    return COUNTRIES.includes(region) ? region : "";
  };

  fillCountries();
  country.value = guessCountry();
  showStateField();
  country.addEventListener("change", showStateField);
  document.addEventListener("flexago:language", fillCountries);

  // Which QR code brought the visitor (saved by launch-banner.js), else "website".
  const savedSource = () => {
    try {
      const fromUrl = new URLSearchParams(location.search).get("qr");
      return fromUrl || sessionStorage.getItem("flexagoSource") || "website";
    } catch (e) { return "website"; }
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      say("Please enter a valid email address.", "bad");
      email.focus();
      return;
    }

    if (!country.value) {
      say("Please choose your country.", "bad");
      country.focus();
      return;
    }

    const state = country.value === "US" ? usState.value : stateText.value.trim();

    button.disabled = true;
    try {
      const res = await fetch(`${API}/api/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, country: country.value, state, role: role.value, source: savedSource() })
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json.success) {
        say(json.error || "Couldn't save that. Please try again.", "bad");
        return;
      }

      const keepCountry = country.value;
      form.reset();
      country.value = keepCountry;
      showStateField();
      say("You're on the list. We'll email you at launch and when FlexaGo reaches your city.", "ok");
      if (window.FlexagoAds) window.FlexagoAds.track("waitlist");
    } catch (error) {
      say("Couldn't save that. Please try again.", "bad");
    } finally {
      button.disabled = false;
    }
  });
})();
