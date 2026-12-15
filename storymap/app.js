"use strict";

const timeline = document.querySelector("#timeline");
const selectionPanel = document.querySelector("#selected-stop");
let map;
let markersById = new Map();
let activeCard;
const references = {
  r1: "https://www.cdc.gov/museum/online/story-of-cdc/polio/index.html",
  r2: "https://polioeradication.org/about-polio/history-of-polio/",
  r3: "https://www.who.int/news-room/fact-sheets/detail/poliomyelitis",
  r4: "https://polioeradication.org/wp-content/uploads/2022/06/Polio-Eradication-Strategy-2022-2026-Delivering-on-a-Promise.pdf",
  r6: "https://doi.org/10.1126/science.109.2822.85",
  r7: "https://doi.org/10.1001/jama.1953.02940130001001",
  r8: "https://doi.org/10.1001/jama.1955.02960140028004",
  r9: "https://doi.org/10.1093/aje/kwq320",
  r10: "https://doi.org/10.1146/annurev.micro.58.030603.123625",
  r11: "https://iris.who.int/server/api/core/bitstreams/21921ce5-895e-404f-b6e4-dfb3008b1423/content"
};

function showError(message) {
  timeline.replaceChildren();
  const error = document.createElement("p");
  error.className = "load-error";
  error.setAttribute("role", "alert");
  error.textContent = message;
  timeline.append(error);
}

function selectStop(stop, card, shouldMoveMap) {
  if (activeCard) {
    activeCard.classList.remove("is-active");
    activeCard.removeAttribute("aria-current");
  }
  activeCard = card;
  activeCard.classList.add("is-active");
  activeCard.setAttribute("aria-current", "true");

  const marker = markersById.get(stop.id);
  if (shouldMoveMap && marker && map) {
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.setView([stop.lat, stop.lon], Math.max(map.getZoom(), 4), { animate });
    marker.openPopup();
    if (window.matchMedia("(max-width: 850px)").matches) {
      document.querySelector(".map-panel").scrollIntoView({ block: "start" });
    }
  }

  selectionPanel.replaceChildren();
  const label = document.createElement("p");
  label.className = "eyebrow";
  label.textContent = "Selected stop";
  const title = document.createElement("p");
  title.className = "selection-title";
  title.textContent = `${stop.year} — ${stop.title}`;
  const place = document.createElement("p");
  place.className = "place";
  place.textContent = stop.place;
  const summary = document.createElement("p");
  summary.textContent = stop.summary;
  selectionPanel.append(label, title, place, summary, card.querySelector(".source-list").cloneNode(true));
}

function renderStop(stop, index) {
  const card = document.createElement("article");
  card.className = "stop-card";
  const year = document.createElement("p");
  year.className = "stop-year";
  year.textContent = stop.year;
  const heading = document.createElement("h3");
  heading.id = `stop-${stop.id}`;
  heading.textContent = stop.title;
  const place = document.createElement("p");
  place.className = "stop-place";
  place.textContent = stop.place;
  const text = document.createElement("p");
  text.className = "stop-text";
  text.textContent = stop.summary;
  const focusButton = document.createElement("button");
  focusButton.className = "focus-button";
  focusButton.type = "button";
  focusButton.textContent = "Show on map";
  focusButton.setAttribute("aria-label", `Show ${stop.year}: ${stop.title} on the map`);
  const sources = document.createElement("ul");
  sources.className = "source-list";
  sources.setAttribute("aria-label", `Sources for ${stop.title}`);

  for (const reference of stop.references) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = reference.url || references[reference.id.split("-")[0]] || `../REFERENCES.md#${reference.id}`;
    link.textContent = reference.label;
    item.append(link);
    sources.append(item);
  }

  card.append(year, heading, place, text, focusButton, sources);
  const atlasYear = Number(stop.year);
  if (atlasYear >= 1980 && atlasYear <= 2023) {
    const mapLink = document.createElement("a");
    mapLink.href = `?year=${atlasYear}#atlas`;
    mapLink.textContent = `Open the ${atlasYear} case map`;
    mapLink.className = "atlas-stop-link";
    focusButton.after(mapLink);
  }
  focusButton.addEventListener("click", () => selectStop(stop, card, true));

  if (map) {
    const marker = L.marker([stop.lat, stop.lon]).addTo(map);
    const popup = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = stop.title;
    popup.append(title, `${stop.year} · ${stop.place}`);
    marker.bindPopup(popup);
    marker.on("click", () => selectStop(stop, card, false));
    markersById.set(stop.id, marker);
  }
  timeline.append(card);
  if (index === 0) selectStop(stop, card, false);
}

async function initializeMap() {
  const mapElement = document.querySelector("#map");
  if (!window.L) {
    mapElement.replaceChildren();
    const message = document.createElement("p");
    message.className = "map-fallback";
    message.textContent = "The map library could not be loaded. Timeline entries and citations remain available.";
    mapElement.append(message);
    return;
  }

  map = L.map(mapElement, { scrollWheelZoom: false, minZoom: 1, maxZoom: 12 }).setView([24, 5], 2);
  const streetMap = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  });
  const response = await fetch("countries.geojson");
  if (response.ok) {
    const boundaries = L.geoJSON(await response.json(), {
      interactive: false,
      style: { color: "#6d8d7b", weight: 0.8, fillColor: "#eaeccf", fillOpacity: 1 }
    }).addTo(map);
    L.control.layers({ "Country outlines": boundaries, "Street map (online)": streetMap }).addTo(map);
  } else {
    streetMap.addTo(map);
  }
}

async function loadStory() {
  try {
    const response = await fetch("./stops.json");
    if (!response.ok) throw new Error(`Timeline data returned HTTP ${response.status}.`);
    const stops = await response.json();
    if (!Array.isArray(stops) || stops.length === 0) throw new Error("Timeline data is empty or invalid.");
    await initializeMap();
    timeline.replaceChildren();
    stops.forEach(renderStop);
    if (map && markersById.size > 0) {
      const group = L.featureGroup(Array.from(markersById.values()));
      map.fitBounds(group.getBounds().pad(0.18), { maxZoom: 3 });
    }
  } catch (error) {
    showError(`Could not load the timeline: ${error.message} Open this page through a local web server and try again.`);
  }
}

loadStory();
