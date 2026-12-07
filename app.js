let activeCountry = "italy";
let offlineEnabled = false;
let gpsEnabled = true;
let sharingActive = false;
let map, markersLayer, tileLayer;
let reports = JSON.parse(localStorage.getItem("tss_handoff_reports")) || SEED_DATA.initialReports;
let timerSeconds = 10;
let timerId = null;
let sosCountdownId = null;
let headerTaps = 0;
let headerTapReset = null;

function logAudit(msg) {
  const box = document.getElementById("audit-log");
  const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const row = document.createElement("div");
  row.textContent = `[${ts}] ${msg}`;
  box.prepend(row);
}

function initMap() {
  const city = SEED_DATA.cities[activeCountry];
  map = L.map("map", { zoomControl: true }).setView(city.coords, 14);
  tileLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri",
    maxZoom: 19
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
  renderApp();
}

function syncMapLayer() {
  if (!map || !tileLayer) return;
  if (offlineEnabled || !gpsEnabled) {
    if (map.hasLayer(tileLayer)) map.removeLayer(tileLayer);
    document.getElementById("map").style.background = "#D8DEE9";
  } else {
    document.getElementById("map").style.background = "";
    if (!map.hasLayer(tileLayer)) tileLayer.addTo(map);
  }
}

function renderApp() {
  const city = SEED_DATA.cities[activeCountry];

  document.getElementById("area-sublabel").textContent = city.areaLabel;
  document.getElementById("welcome-title").textContent = city.countryBanner;
  document.getElementById("mock-call-primary-btn").textContent = `Call ${city.emergencyNumbers.general} (Mock Dialer)`;
  document.getElementById("em-secondary-text").textContent =
    `Police: ${city.emergencyNumbers.police} • Medical: ${city.emergencyNumbers.medical} • Fire: ${city.emergencyNumbers.fire}`;

  // Home Alerts Feed
  document.getElementById("home-alerts-feed").innerHTML = city.alerts.map(a => `
    <article class="rounded-2xl p-3.5 border space-y-1.5" style="background: var(--card); border-color: var(--field);">
      <div class="flex flex-wrap items-center gap-1.5 text-[13px] font-bold">
        ${a.urgent ? `<span class="px-2 py-0.5 rounded-lg" style="background: var(--redTint); color: var(--red);">URGENT</span>` : ""}
        <span class="px-2 py-0.5 rounded-lg" style="background: var(--greenTint); color: var(--green);">${a.source}</span>
        <span style="color: var(--muted);">Updated ${a.updated}</span>
      </div>
      <h3 class="text-base font-bold">${a.title}</h3>
      <p class="text-sm" style="color: var(--ink2);">${a.details}</p>
      <p class="text-[13px]" style="color: var(--muted);">${a.zone}</p>
    </article>
  `).join("");

  // Map & Safe Havens
  map.setView(city.coords, 14);
  markersLayer.clearLayers();
  if (gpsEnabled) {
    L.marker(city.coords).bindPopup(`<b>${city.name}</b>`).addTo(markersLayer);
  }
  syncMapLayer();

  document.getElementById("gps-off-banner").classList.toggle("hidden", gpsEnabled);
  document.getElementById("location-havens-list").innerHTML = city.safeHavens.map(h => `
    <div class="p-2.5 rounded-xl border flex justify-between items-center text-xs" style="background: var(--sunk); border-color: var(--line);">
      <div>
        <p class="font-bold text-sm">${h.name}</p>
        <p style="color: var(--muted);">${h.type} • Verified • ${h.hours} • Updated ${h.updated}</p>
      </div>
      <span class="font-bold">${gpsEnabled ? h.dist : "Manual"}</span>
    </div>
  `).join("");

  // Community Board (Approved only + sort)
  const sortBy = document.getElementById("forum-sort-select").value;
  const approved = reports
    .filter(r => r.city === activeCountry && r.status === "Approved")
    .sort((a, b) => {
      if (sortBy === "oldest") return a.timestamp.localeCompare(b.timestamp);
      if (sortBy === "alpha") return a.title.localeCompare(b.title);
      return b.timestamp.localeCompare(a.timestamp);
    });

  document.getElementById("forum-approved-list").innerHTML = approved.length === 0
    ? `<p class="text-xs" style="color: var(--muted);">No approved reports for ${city.name} yet.</p>`
    : approved.map(r => `
      <article class="rounded-2xl p-3.5 border space-y-1.5" style="background: var(--card); border-color: var(--field);">
        <div class="flex justify-between items-center text-[13px]">
          <span class="font-bold px-2 py-0.5 rounded-lg" style="background: var(--greenTint); color: var(--green);">Community report</span>
          <span style="color: var(--muted);">${r.timestamp}</span>
        </div>
        <h3 class="text-base font-bold">${r.title}</h3>
        <p class="text-sm" style="color: var(--ink2);">${r.description}</p>
      </article>
    `).join("");

  // My Reports Tracker
  document.getElementById("my-reports-list").innerHTML = reports.map(r => `
    <div class="p-2 rounded-xl border flex justify-between items-center" style="background: var(--sunk); border-color: var(--line);">
      <div>
        <p class="font-bold">${r.id}: ${r.title}</p>
        <p style="color: var(--muted);">${r.anonymous ? "Anonymous" : "TA-06"} • ${r.city.toUpperCase()}</p>
      </div>
      <span class="font-bold px-2 py-0.5 rounded-lg"
            style="background: ${r.status === "Approved" ? "var(--greenTint)" : "var(--amberTint)"}; color: ${r.status === "Approved" ? "var(--green)" : "var(--amberText)"};">
        ${r.status}
      </span>
    </div>
  `).join("");

  renderModeratorQueue();
}

function switchTab(tab) {
  ["forum", "home", "location"].forEach(t => {
    document.getElementById(`screen-${t}`).classList.toggle("hidden", t !== tab);
  });
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const isSel = btn.dataset.tab === tab;
    btn.setAttribute("aria-current", isSel ? "page" : "false");
    btn.style.background = isSel ? "var(--navy)" : "transparent";
    btn.style.color = isSel ? "var(--onNavy)" : "var(--ink)";
  });
  if (tab === "location" && map) {
    setTimeout(() => map.invalidateSize(), 100);
  }
}

function switchCountry(key) {
  activeCountry = key;
  renderApp();
  logAudit(`Country context set to ${SEED_DATA.cities[key].name}.`);
}

function toggleOfflineMode() {
  offlineEnabled = !offlineEnabled;
  document.getElementById("offline-banner").classList.toggle("hidden", !offlineEnabled);
  document.getElementById("offline-status-badge").textContent = offlineEnabled ? "Offline" : "Pack";
  syncMapLayer();
  logAudit(offlineEnabled ? "Offline pack active." : "Online mode active.");
}

// Scenario Search
function runScenarioQuery(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return;
  const match = SEED_DATA.scenarios.find(s => s.keywords.some(k => q.includes(k)));
  const box = document.getElementById("guidance-box");
  const sugg = document.getElementById("guidance-suggestions");

  if (match) {
    document.getElementById("guidance-title").textContent = match.title;
    document.getElementById("guidance-meta").textContent = "Reviewed guidance • Last updated 2026-12-04";
    document.getElementById("guidance-steps").innerHTML = match.steps.map(s => `<li>${s}</li>`).join("");
    sugg.classList.add("hidden");
  } else {
    document.getElementById("guidance-title").textContent = "No results";
    document.getElementById("guidance-meta").textContent = "Only reviewed guidance is shown. Try one of these topics or open SOS.";
    document.getElementById("guidance-steps").innerHTML = "";
    sugg.classList.remove("hidden");
  }
  box.classList.remove("hidden");
  logAudit(`Scenario search ran for "${q}".`);
}

document.getElementById("scenario-search-btn").addEventListener("click", () => {
  runScenarioQuery(document.getElementById("scenario-input").value);
});
document.getElementById("toggle-briefing-btn").addEventListener("click", () => {
  document.getElementById("briefing-card").classList.toggle("hidden");
});
document.getElementById("offline-pack-btn").addEventListener("click", toggleOfflineMode);

// Location Controls
document.getElementById("toggle-gps-btn").addEventListener("click", (e) => {
  gpsEnabled = !gpsEnabled;
  e.target.textContent = gpsEnabled ? "GPS: On" : "GPS: Off";
  renderApp();
  logAudit(gpsEnabled ? "Location permission enabled." : "Location permission turned off (manual fallback).");
});
document.getElementById("city-lookup-btn").addEventListener("click", () => {
  const q = document.getElementById("city-lookup-input").value.trim().toLowerCase();
  if (q.includes("rome") || q.includes("italy")) return switchCountry("italy");
  if (q.includes("paris") || q.includes("france")) return switchCountry("france");
  if (q.includes("geneva") || q.includes("swiss")) return switchCountry("switzerland");
  alert("Try Rome, Paris, or Geneva.");
});

// Emergency Mode, Mock Dialer & 3s SOS Countdown
document.getElementById("sos-top-btn").addEventListener("click", () => {
  document.getElementById("emergency-modal").classList.remove("hidden");
  logAudit("Emergency Mode opened.");
});
document.getElementById("emergency-close-btn").addEventListener("click", () => {
  document.getElementById("emergency-modal").classList.add("hidden");
});
document.getElementById("mock-call-primary-btn").addEventListener("click", () => {
  const num = SEED_DATA.cities[activeCountry].emergencyNumbers.general;
  logAudit(`Mock dialer logged call to ${num}. No real call placed.`);
  alert(`[Mock Dialer] Logged call to ${num}. No real call was placed.`);
});

document.getElementById("sos-countdown-btn").addEventListener("click", () => {
  clearInterval(sosCountdownId);
  let left = 3;
  const statusEl = document.getElementById("sos-state-chip");
  const cancelBtn = document.getElementById("sos-cancel-btn");
  cancelBtn.classList.remove("hidden");
  statusEl.textContent = `Status: Countdown (${left}s)`;

  sosCountdownId = setInterval(() => {
    left--;
    if (left > 0) {
      statusEl.textContent = `Status: Countdown (${left}s)`;
    } else {
      clearInterval(sosCountdownId);
      cancelBtn.classList.add("hidden");
      const reqId = "SOS-" + Math.floor(1000 + Math.random() * 9000);
      statusEl.textContent = offlineEnabled
        ? `Status: Queued offline (${reqId})`
        : `Status: Delivery confirmed (${reqId})`;
      logAudit(`${reqId} ${offlineEnabled ? "queued offline" : "delivered"} with GPS & 87% battery.`);
    }
  }, 1000);
});

document.getElementById("sos-cancel-btn").addEventListener("click", () => {
  clearInterval(sosCountdownId);
  document.getElementById("sos-cancel-btn").classList.add("hidden");
  document.getElementById("sos-state-chip").textContent = "Status: Idle (Cancelled)";
  logAudit("SOS countdown cancelled; no alert sent.");
});

// Discreet SOS (Triple-tap welcome title: no sound, vibration, or UI change)
document.getElementById("welcome-title").addEventListener("click", () => {
  headerTaps++;
  clearTimeout(headerTapReset);
  headerTapReset = setTimeout(() => { headerTaps = 0; }, 800);
  if (headerTaps === 3) {
    headerTaps = 0;
    logAudit("[DISCREET] Silent SOS queued with no screen or audio feedback.");
  }
});

// Check-in Timer (10s demo) & Location Sharing
document.getElementById("quick-timer-btn").addEventListener("click", () => {
  clearInterval(timerId);
  timerSeconds = 10;
  document.getElementById("confirm-safe-quick").classList.remove("hidden");
  document.getElementById("timer-badge").textContent = `Timer: 00:${timerSeconds}`;
  logAudit("Check-in timer started (10s demo).");

  timerId = setInterval(() => {
    timerSeconds--;
    document.getElementById("timer-badge").textContent = `Timer: 00:${timerSeconds < 10 ? "0" + timerSeconds : timerSeconds}`;
    if (timerSeconds <= 0) {
      clearInterval(timerId);
      document.getElementById("confirm-safe-quick").classList.add("hidden");
      document.getElementById("timer-badge").textContent = "Timer: Missed";
      logAudit("Check-in missed: last location & 87% battery sent to TC-A, TC-B.");
      alert("Check-in missed! Simulated alert sent to trusted contacts.");
    }
  }, 1000);
});

document.getElementById("confirm-safe-quick").addEventListener("click", () => {
  clearInterval(timerId);
  document.getElementById("confirm-safe-quick").classList.add("hidden");
  document.getElementById("timer-badge").textContent = "Timer: Safe";
  logAudit("User tapped I'm Safe; check-in timer stopped.");
});

document.getElementById("quick-share-btn").addEventListener("click", (e) => {
  sharingActive = !sharingActive;
  e.target.textContent = sharingActive ? "Sharing: Active (Stop)" : "Location sharing (1h)";
  logAudit(sharingActive ? "Temporary location sharing started (1h default)." : "Location sharing stopped.");
});

// Phrasebook & Post-Incident Lodging
function openToolModal(kind) {
  const city = SEED_DATA.cities[activeCountry];
  const titleEl = document.getElementById("tool-modal-title");
  const bodyEl = document.getElementById("tool-modal-body");

  if (kind === "phrasebook") {
    titleEl.textContent = "Phrasebook";
    bodyEl.innerHTML = city.phrases.map(p => `
      <div class="p-2.5 rounded-xl border" style="background: var(--sunk); border-color: var(--line);">
        <p class="font-bold">${p.en}</p>
        <p class="text-sm font-bold" style="color: var(--blue);">${p.local}</p>
        <p style="color: var(--muted);">${p.phonetic}</p>
      </div>
    `).join("");
  } else {
    titleEl.textContent = "Post-incident help & lodging";
    bodyEl.innerHTML = city.lodging.map(l => `
      <div class="p-2.5 rounded-xl border" style="background: var(--sunk); border-color: var(--line);">
        <p class="font-bold">${l.name} (${l.dist})</p>
        <p style="color: var(--muted);">${l.note}</p>
      </div>
    `).join("");
  }
  document.getElementById("tool-modal").classList.remove("hidden");
}

// Profile, Accessibility, Vault & Moderator Queue
document.getElementById("profile-open-btn").addEventListener("click", () => {
  document.getElementById("profile-modal").classList.remove("hidden");
});
document.getElementById("profile-close-btn").addEventListener("click", () => {
  document.getElementById("profile-modal").classList.add("hidden");
});
document.getElementById("theme-toggle-btn").addEventListener("click", (e) => {
  const isDark = document.body.classList.toggle("dark-theme");
  e.target.textContent = `Dark theme: ${isDark ? "On" : "Off"}`;
  logAudit(`Theme switched to ${isDark ? "dark" : "light"}.`);
});
document.getElementById("text-size-select").addEventListener("change", (e) => {
  document.documentElement.style.setProperty("--font-scale", e.target.value);
  logAudit(`Text scale set to ${Math.round(parseFloat(e.target.value) * 100)}%.`);
});
document.getElementById("reveal-name-btn").addEventListener("click", (e) => {
  const el = document.getElementById("prof-name-val");
  const masked = el.textContent.includes("*");
  el.textContent = masked ? "Elena Rostova" : "***** ******";
  e.target.textContent = masked ? "Mask" : "Reveal";
});
document.getElementById("vault-unlock-btn").addEventListener("click", () => {
  if (document.getElementById("vault-pin-input").value === "1234") {
    document.getElementById("vault-locked-view").classList.add("hidden");
    document.getElementById("vault-unlocked-view").classList.remove("hidden");
    document.getElementById("vault-pin-input").value = "";
    logAudit("Document vault unlocked via PIN.");
  } else {
    alert("Incorrect PIN. Use 1234.");
  }
});
document.getElementById("vault-lock-btn").addEventListener("click", () => {
  document.getElementById("vault-unlocked-view").classList.add("hidden");
  document.getElementById("vault-locked-view").classList.remove("hidden");
});
document.getElementById("sim-403-btn").addEventListener("click", () => {
  logAudit("AUDIT LOG: ACCESS_DENIED (HTTP 403) on non-moderator role check.");
  alert("Simulated HTTP 403 Access Denied logged to read-only audit log.");
});

// Community Report Submission & Moderation
document.getElementById("open-new-report-btn").addEventListener("click", () => {
  document.getElementById("report-modal").classList.remove("hidden");
});
document.getElementById("rep-cancel-btn").addEventListener("click", () => {
  document.getElementById("report-modal").classList.add("hidden");
});
document.getElementById("rep-submit-btn").addEventListener("click", () => {
  const title = document.getElementById("rep-title").value.trim();
  const desc = document.getElementById("rep-desc").value.trim();
  if (!title || !desc) {
    alert("Please complete all required fields.");
    return;
  }
  const item = {
    id: "R-" + Math.floor(200 + Math.random() * 799),
    city: activeCountry,
    category: document.getElementById("rep-cat").value,
    title,
    location: SEED_DATA.cities[activeCountry].areaLabel,
    description: desc,
    anonymous: document.getElementById("rep-anon").checked,
    status: "Pending",
    flags: [],
    corroboration: 1,
    timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC"
  };
  reports.unshift(item);
  localStorage.setItem("tss_handoff_reports", JSON.stringify(reports));
  document.getElementById("report-modal").classList.add("hidden");
  document.getElementById("rep-title").value = "";
  document.getElementById("rep-desc").value = "";
  renderApp();
  logAudit(`Report ${item.id} submitted (${item.anonymous ? "Anonymous" : "TA-06"}); held for moderation.`);
  alert("Report submitted for review. Open Profile to approve or reject in the Moderator queue.");
});

function renderModeratorQueue() {
  const pending = reports.filter(r => r.status === "Pending");
  const box = document.getElementById("mod-pending-list");
  if (pending.length === 0) {
    box.innerHTML = `<p style="color: var(--muted);">No pending reports to review.</p>`;
    return;
  }
  box.innerHTML = pending.map(r => `
    <div class="p-2.5 rounded-xl border space-y-1.5" style="background: var(--sunk); border-color: var(--line);">
      <p class="font-bold">${r.id}: ${r.title} (${r.category})</p>
      <p style="color: var(--ink2);">${r.description}</p>
      <div class="flex gap-2 pt-1">
        <button onclick="reviewReport('${r.id}', 'Approved')" class="tap-target px-3 rounded-lg font-bold"
                style="background: var(--green); color: #FFFFFF;">Approve</button>
        <button onclick="reviewReport('${r.id}', 'Rejected')" class="tap-target px-3 rounded-lg font-bold"
                style="background: var(--red); color: #FFFFFF;">Reject</button>
      </div>
    </div>
  `).join("");
}

function reviewReport(id, status) {
  const target = reports.find(r => r.id === id);
  if (!target) return;
  target.status = status;
  localStorage.setItem("tss_handoff_reports", JSON.stringify(reports));
  renderApp();
  logAudit(`AUDIT LOG: MOD-01 set ${id} to ${status}.`);
}

document.getElementById("forum-sort-select").addEventListener("change", renderApp);
window.addEventListener("DOMContentLoaded", initMap);