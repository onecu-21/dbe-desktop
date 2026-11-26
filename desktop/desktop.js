// SPDX-License-Identifier: GPL-2.0-or-later
"use strict";

const clock = document.getElementById("clock");
const date = document.getElementById("date");

function tick() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  clock.dateTime = now.toISOString();
  date.textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
}
tick();
setInterval(tick, 1000);

// Turn what the user typed into a URL: the launcher box works like the address bar,
// and a bare word is an app name looked up on PATH by app.localhost.
function resolve(input) {
  const q = input.trim();
  if (!q || /\s/.test(q)) return null;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(q)) return q;
  const host = q.split(/[/?#]/, 1)[0].toLowerCase().replace(/:\d+$/, "");
  if (host === "localhost" || host.endsWith(".localhost")) return "http://" + q;
  if (/^[a-z0-9][a-z0-9_-]*$/i.test(q)) return "http://app.localhost/" + encodeURIComponent(q);
  if (host.includes(".")) return "https://" + q;
  return null;
}

const form = document.getElementById("launch");
const query = document.getElementById("query");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const url = resolve(query.value);
  if (url) {
    location.assign(url);
    return;
  }
  query.classList.add("invalid");
});

query.addEventListener("input", () => query.classList.remove("invalid"));
