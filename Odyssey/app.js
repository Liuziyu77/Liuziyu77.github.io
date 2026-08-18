(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const pad = (value) => String(value).padStart(2, "0");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ui = {
    voyage: $("#voyage"),
    loading: $("#loading-state"),
    intro: $("#intro-panel"),
    begin: $("#begin-button"),
    brand: $("#brand-home"),
    eventPanel: $("#event-panel"),
    eventNumber: $("#event-number"),
    eventTime: $("#event-time"),
    eventStage: $("#event-stage"),
    eventName: $("#event-name"),
    eventGreek: $("#event-greek"),
    eventLocation: $("#event-location"),
    eventLocationBasis: $("#event-location-basis"),
    eventVisual: $("#event-visual"),
    eventSummary: $("#event-summary"),
    eventChoice: $("#event-choice"),
    eventQuote: $("#event-quote"),
    statusStage: $("#status-stage"),
    statusCurrent: $("#status-current"),
    timeline: $("#timeline"),
    timelineTitle: $("#timeline-title"),
    timelineDistance: $("#timeline-distance"),
    previous: $("#previous-button"),
    next: $("#next-button"),
    autoplay: $("#autoplay-button"),
    overview: $("#overview-button"),
    sound: $("#sound-button"),
    ending: $("#ending-panel"),
    endingClose: $("#ending-close"),
    replay: $("#replay-button")
  };

  let map;
  let tileLayer;
  let routeBase;
  let routeTravelled;
  let routeActiveSegment;
  let completedRouteIndex = -1;
  const completedSegmentLayers = [];
  let shipMarker;
  let events = [];
  let mapMarkers = [];
  let activeIndex = -1;
  let started = false;
  let animationFrame = 0;
  let autoTimer = 0;
  let autoPlaying = false;
  let oceanSound = null;

  const overviewBounds = [[32.4, 0.0], [42.6, 28.0]];

  const eventImages = {
    troy: {
      file: "Claes Jansz. van der Willigen - The burning of Troy - S-2004-195 - Finnish National Gallery.jpg",
      caption: "《特洛伊之火》",
      credit: "C. van der Willigen · CC0",
      position: "center 52%"
    },
    ismaros: {
      file: "Odysseus vecht met de Kikonen De werken van Odysseus (serietitel), RP-P-OB-66.735.jpg",
      caption: "《奥德修斯与基科涅斯人之战》",
      credit: "T. van Thulden · Rijksmuseum · CC0",
      position: "center 45%"
    },
    lotus: {
      file: "Odysseus in het land van de lotuseters De werken van Odysseus (serietitel), RP-P-OB-66.736.jpg",
      caption: "《奥德修斯在食莲者之国》",
      credit: "T. van Thulden · Rijksmuseum · CC0",
      position: "center 48%"
    },
    cyclops: {
      file: "Turner - Ulysses deriding Polyphemus 1829.jpg",
      caption: "《奥德修斯嘲弄波吕斐摩斯》",
      credit: "J. M. W. Turner · Public Domain",
      position: "center 48%"
    },
    aeolia: {
      file: "Isaac Moillon - Éole donnant les vents à Ulysse.jpg",
      caption: "《埃俄罗斯将风交给奥德修斯》",
      credit: "Isaac Moillon · Public Domain",
      position: "center 40%"
    },
    laestrygonians: {
      file: "Odysseus bei den Laestrygonen.jpg",
      caption: "《奥德修斯遭遇莱斯特律戈涅斯人》",
      credit: "F. Preller the Younger · Public Domain",
      position: "center 48%"
    },
    circe: {
      file: "Circe Offering the Cup to Odysseus.jpg",
      caption: "《喀耳刻向奥德修斯递上魔杯》",
      credit: "J. W. Waterhouse · Public Domain",
      position: "center 27%"
    },
    underworld: {
      file: "Alessandro Allori - Odysseus questions the seer Tiresias.jpg",
      caption: "《奥德修斯向先知忒瑞西阿斯问卜》",
      credit: "Alessandro Allori · Public Domain",
      position: "center 42%"
    },
    sirens: {
      file: "John William Waterhouse - Ulysses and the Sirens - Google Art Project.jpg",
      caption: "《奥德修斯与塞壬》",
      credit: "J. W. Waterhouse · Public Domain",
      position: "center 43%"
    },
    scylla: {
      file: "William Bromley - Odysseus Between Scylla and Charybdis, 1806.jpg",
      caption: "《奥德修斯在斯库拉与卡律布狄斯之间》",
      credit: "William Bromley · Public Domain",
      position: "center 45%"
    },
    thrinacia: {
      file: "Pellegrino Tibaldi 001.jpg",
      caption: "《奥德修斯的同伴掠夺太阳神牛群》",
      credit: "Pellegrino Tibaldi · Public Domain",
      position: "center 48%"
    },
    ogygia: {
      file: "Calypso Calipso mitología griega greek.jpg",
      caption: "《奥德修斯与卡吕普索》",
      credit: "Arnold Böcklin · Public Domain",
      position: "center 43%"
    },
    phaeacia: {
      file: "Odysseus en Nausikaä, SK-A-4278.jpg",
      caption: "《奥德修斯与瑙西卡》",
      credit: "Joachim von Sandrart · Rijksmuseum · CC0",
      position: "center 46%"
    },
    ithaca: {
      file: "Pinturicchio, Return of Odysseus.jpg",
      caption: "《奥德修斯归来》",
      credit: "Pinturicchio · Public Domain",
      position: "center 43%"
    }
  };

  function commonsImageUrl(file, width = 960) {
    return `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(file)}?width=${width}`;
  }

  function commonsPageUrl(file) {
    return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
  }

  function motifSvg(type) {
    const scenes = {
      ship: `<path class="figure-fill" d="M52 106c35 22 113 27 175-1l28-23-18 36H72z"/><path class="figure-stroke" d="M149 99V25M149 29c42 8 65 34 68 58-24-15-42-21-68-22M141 36c-24 10-38 28-40 48 15-9 26-13 40-15"/><circle class="figure-fill" cx="84" cy="97" r="4"/><circle class="figure-fill" cx="101" cy="101" r="4"/>`,
      spears: `<path class="figure-stroke" d="M67 116l9-73M119 115l-4-82M206 116l20-76M257 116l-8-68"/><path class="figure-fill" d="M72 33l8 17-16-2zM114 23l8 17-16-1zM229 31l3 19-15-6zM251 38l6 18-16-3z"/><circle class="figure-fill" cx="98" cy="60" r="12"/><path class="figure-fill" d="M83 72h31l17 47H66z"/><circle class="figure-fill" cx="213" cy="65" r="12"/><path class="figure-fill" d="M196 77h32l17 42h-65z"/>`,
      lotus: `<path class="figure-stroke fine" d="M160 126V78M160 104c-20-15-38-14-52-3M160 97c21-15 37-16 52-5"/><path class="figure-fill" d="M160 80c-35-9-45-35-34-55 17 3 29 17 34 34 5-17 17-31 34-34 11 20 1 46-34 55z"/><path class="clay-cut" d="M160 69c-15-8-20-22-14-35 7 6 12 16 14 27 2-11 7-21 14-27 6 13 1 27-14 35z"/><circle class="figure-fill" cx="76" cy="91" r="10"/><circle class="figure-fill" cx="245" cy="91" r="10"/>`,
      cyclops: `<path class="figure-fill" d="M126 121c-1-44 6-92 42-92 38 0 48 50 48 92z"/><ellipse class="clay-cut" cx="170" cy="57" rx="20" ry="13"/><circle class="figure-fill" cx="170" cy="57" r="6"/><path class="clay-cut" d="M154 79q16 13 32 0-4 25-16 25t-16-25z"/><path class="figure-stroke" d="M124 69L75 45M215 74l39-36"/><path class="figure-fill" d="M50 119l18-45h17l17 45z"/><circle class="figure-fill" cx="76" cy="66" r="9"/>`,
      wind: `<path class="figure-fill" d="M74 91c-18-34 1-65 35-63 34 2 48 37 26 61-18 20-44 20-61 2z"/><circle class="clay-cut" cx="100" cy="53" r="3"/><path class="clay-cut" d="M99 69q14-8 27 1-15 12-27-1z"/><path class="figure-stroke fine" d="M129 69c34-22 52-3 81-11 21-6 22-21 10-25M134 80c37-8 50 18 82 11 16-4 23-14 18-24M126 93c34 9 55 34 90 18 12-6 15-16 10-25"/>`,
      giant: `<circle class="figure-fill" cx="223" cy="43" r="17"/><path class="figure-fill" d="M201 59h40l30 65h-86z"/><path class="figure-stroke" d="M202 66l-52 22M238 64l26 34"/><circle class="figure-fill" cx="143" cy="89" r="14"/><path class="figure-fill" d="M43 113c30 15 68 17 102 2l16-15-10 26H53z"/><path class="figure-stroke fine" d="M95 111V77m0 3c20 5 31 16 34 28"/>`,
      circe: `<circle class="figure-fill" cx="162" cy="40" r="12"/><path class="figure-fill" d="M148 52h28l25 72h-76z"/><path class="figure-stroke" d="M150 59l-34 29M174 59l25 24M198 82l22-58"/><path class="figure-fill" d="M215 18l9 7-7 8-8-6zM53 110c0-18 16-30 38-28 18 2 30 12 31 27l-10 14H66zM55 92L43 78l18 4M102 86l15-13-3 20"/><circle class="clay-cut" cx="70" cy="95" r="2"/>`,
      underworld: `<path class="figure-fill" d="M38 126V45h18v81M100 126V27h19v99M203 126V35h19v91M265 126V53h18v73M145 126c-8-28-5-57 16-65 22 8 25 37 17 65z"/><circle class="clay-cut" cx="154" cy="80" r="3"/><circle class="clay-cut" cx="168" cy="80" r="3"/><path class="figure-stroke fine" d="M30 44h35M92 26h35M195 34h35M257 52h34M152 96q9 7 18 0"/>`,
      sirens: `<path class="figure-fill" d="M54 67c17-28 46-24 55-2 6 15-6 25-19 29l-10 26H66l7-27c-15-3-27-11-19-26zM102 67l27-18-9 32zM245 64c-14-25-40-20-48 0-5 14 5 23 17 27l9 28h14l-6-29c14-3 22-10 14-26zM202 66l-25-17 8 30zM108 119c28 14 66 15 99-2l13-12-8 23h-93z"/><circle class="clay-cut" cx="82" cy="55" r="9"/><circle class="clay-cut" cx="220" cy="53" r="8"/><path class="figure-stroke fine" d="M160 117V74m0 10l23 29m-23-22l-18 22"/>`,
      strait: `<path class="figure-stroke" d="M48 108q-12-48 26-67M70 105q3-43 31-60M91 108q15-35 39-49"/><circle class="figure-fill" cx="75" cy="40" r="10"/><circle class="figure-fill" cx="101" cy="44" r="10"/><circle class="figure-fill" cx="130" cy="58" r="10"/><path class="figure-stroke fine" d="M208 102c45-31 90 7 54 31-23 15-55-5-34-21 13-10 31 0 20 10"/><path class="figure-fill" d="M127 118c18 9 46 9 69-2l9-9-7 18h-63z"/>`,
      sun: `<circle class="figure-fill" cx="160" cy="48" r="25"/><path class="figure-stroke" d="M160 11V2M160 94v-9M123 48h-10M207 48h-10M134 22l-8-8M194 82l-8-8M186 22l8-8M126 82l8-8"/><path class="figure-fill" d="M81 115c4-31 31-45 61-30 20-15 53-9 68 15l19-18 11 8-23 24-9 16H91zM94 90L73 71l27 8M196 85l23-18-10 28"/>`,
      island: `<path class="figure-fill" d="M62 122c18-17 31-40 35-69l12-32 9 34c-1 31-13 52-26 69zM107 27c-30-24-55-5-62 11 22-5 41-3 62 5M113 30c25-26 51-9 61 8-23-4-40 1-60 9"/><circle class="figure-fill" cx="199" cy="72" r="10"/><path class="figure-fill" d="M185 82h25l28 38h-72z"/><path class="figure-stroke fine" d="M166 120h93M211 91l34 8M186 91l-25 16"/>`,
      feast: `<path class="figure-fill" d="M63 91h193l-12 16H75zM81 107h9v26h-9zM229 107h9v26h-9z"/><circle class="figure-fill" cx="107" cy="58" r="11"/><path class="figure-fill" d="M94 69h27l15 22H81z"/><circle class="figure-fill" cx="211" cy="58" r="11"/><path class="figure-fill" d="M197 69h28l14 22h-56zM151 69h20l-4 21h-12z"/><path class="figure-stroke fine" d="M116 78l33 8M202 78l-30 8"/><ellipse class="figure-stroke fine" cx="161" cy="66" rx="14" ry="5"/>`,
      bow: `<circle class="figure-fill" cx="116" cy="48" r="11"/><path class="figure-fill" d="M102 59h29l20 64H81z"/><path class="figure-stroke" d="M107 68l45 19M128 68l25 19M154 86l76-28"/><path class="figure-stroke fine" d="M221 26q38 33 0 67M221 26v67M147 85l16-9M147 85l14 12M61 126H263"/><path class="figure-fill" d="M54 122l14-32 14 32zM245 122l14-32 14 32z"/>`
    };

    return `<svg viewBox="0 0 320 160" focusable="false"><g>${scenes[type] || scenes.ship}<path class="figure-stroke fine" d="M12 139q18-11 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0"/></g></svg>`;
  }

  function routeCoordinates() {
    return events.map((event) => [event.lat, event.lng]);
  }

  function routeLegCoordinates(endIndex) {
    if (endIndex <= 0) return [routeCoordinates()[0]];
    const start = events[endIndex - 1];
    const end = events[endIndex];
    const waypoints = (end.routeVia || []).map((point) => [point.lat, point.lng]);
    return [[start.lat, start.lng], ...waypoints, [end.lat, end.lng]];
  }

  function routeGeometry() {
    if (!events.length) return [];
    const path = [[events[0].lat, events[0].lng]];
    for (let endIndex = 1; endIndex < events.length; endIndex += 1) {
      path.push(...routeLegCoordinates(endIndex).slice(1));
    }
    return path;
  }

  function traversalCoordinates(fromIndex, toIndex) {
    const path = [[events[fromIndex].lat, events[fromIndex].lng]];
    if (toIndex > fromIndex) {
      for (let endIndex = fromIndex + 1; endIndex <= toIndex; endIndex += 1) {
        path.push(...routeLegCoordinates(endIndex).slice(1));
      }
    } else {
      for (let endIndex = fromIndex; endIndex > toIndex; endIndex -= 1) {
        path.push(...routeLegCoordinates(endIndex).reverse().slice(1));
      }
    }
    return path;
  }

  function setCompletedRoute(index) {
    if (index === completedRouteIndex) return;
    if (index > completedRouteIndex) {
      const firstSegment = Math.max(1, completedRouteIndex + 1);
      for (let segment = firstSegment; segment <= index; segment += 1) {
        if (completedSegmentLayers[segment]) continue;
        completedSegmentLayers[segment] = window.L.polyline(
          routeLegCoordinates(segment),
          {
            color: "#d39d43",
            weight: 4,
            opacity: 0.95,
            lineCap: "round",
            lineJoin: "round",
            smoothFactor: 0,
            interactive: false,
            className: "route-complete"
          }
        ).addTo(routeTravelled);
      }
    } else {
      for (let segment = completedRouteIndex; segment > index; segment -= 1) {
        if (!completedSegmentLayers[segment]) continue;
        routeTravelled.removeLayer(completedSegmentLayers[segment]);
        completedSegmentLayers[segment] = null;
      }
    }
    completedRouteIndex = index;
  }

  function eventIcon(index) {
    return window.L.divIcon({
      className: "event-marker-shell",
      html: `<span class="event-marker">${index + 1}</span>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
  }

  function shipIcon() {
    return window.L.divIcon({
      className: "ship-marker-shell",
      html: `<div class="ship-marker"><svg viewBox="0 0 54 46" aria-hidden="true"><path class="ship-fill" d="M4 28c11 10 31 12 46-2l-5 14H12z"/><path class="ship-line" d="M27 27V5M27 8c11 2 18 9 19 17-8-4-13-6-19-7M24 10c-7 4-11 9-11 15 4-3 7-4 11-5M5 43q7-4 14 0t14 0t14 0"/></svg></div>`,
      iconSize: [54, 46],
      iconAnchor: [27, 35]
    });
  }

  function waypointIcon() {
    return window.L.divIcon({
      className: "route-waypoint-shell",
      html: '<span class="route-waypoint" aria-hidden="true"></span>',
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    });
  }

  function buildTimeline() {
    const fragment = document.createDocumentFragment();
    events.forEach((event, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "timeline-node";
      button.dataset.index = index;
      button.setAttribute("role", "listitem");
      button.setAttribute("aria-label", `${pad(event.order)} ${event.name}`);
      button.innerHTML = `<span>${event.name}</span>`;
      button.addEventListener("click", () => selectEvent(index, { manual: true }));
      fragment.appendChild(button);
    });
    ui.timeline.appendChild(fragment);
  }

  function buildMap() {
    map = window.L.map("mediterranean-map", {
      center: [38.4, 18.2],
      zoom: 5,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 4,
      maxZoom: 10,
      zoomControl: false,
      worldCopyJump: true,
      preferCanvas: false
    });

    window.L.control.zoom({ position: "topright" }).addTo(map);
    tileLayer = window.L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      subdomains: "abc",
      maxZoom: 17,
      attribution: '地图数据 © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> 贡献者、SRTM｜样式 © <a href="https://opentopomap.org" target="_blank">OpenTopoMap</a>（CC-BY-SA）'
    }).addTo(map);

    const coordinates = routeCoordinates();
    routeBase = window.L.polyline(routeGeometry(), {
      color: "#e0c17a",
      weight: 2,
      opacity: 0.42,
      dashArray: "3 10",
      lineCap: "round",
      smoothFactor: 0,
      interactive: false,
      className: "route-shadow"
    }).addTo(map);

    routeTravelled = window.L.layerGroup().addTo(map);

    routeActiveSegment = window.L.polyline([], {
      color: "#edbd61",
      weight: 4,
      opacity: 1,
      lineCap: "round",
      lineJoin: "round",
      smoothFactor: 0,
      interactive: false,
      className: "route-active-segment"
    }).addTo(map);

    events.forEach((event, index) => {
      const marker = window.L.marker([event.lat, event.lng], {
        icon: eventIcon(index),
        keyboard: true,
        title: `${pad(event.order)} · ${event.name}`,
        zIndexOffset: 100 + index
      }).addTo(map);
      marker.bindTooltip(event.name, {
        direction: "top",
        offset: [0, -15],
        className: "location-tooltip",
        opacity: 1
      });
      marker.on("click", () => selectEvent(index, { manual: true }));
      mapMarkers.push(marker);
    });

    const waypointKeys = new Set();
    events.forEach((event) => {
      (event.routeVia || []).filter((point) => point.label).forEach((point) => {
        const key = `${point.lat}:${point.lng}:${point.label}`;
        if (waypointKeys.has(key)) return;
        waypointKeys.add(key);
        window.L.marker([point.lat, point.lng], {
          icon: waypointIcon(),
          keyboard: false,
          title: point.label,
          zIndexOffset: 50
        }).addTo(map).bindTooltip(point.label, {
          direction: "top",
          offset: [0, -7],
          className: "location-tooltip waypoint-tooltip",
          opacity: 1
        });
      });
    });

    shipMarker = window.L.marker(coordinates[0], {
      icon: shipIcon(),
      interactive: false,
      keyboard: false,
      opacity: 0,
      zIndexOffset: 2000
    }).addTo(map);

    showOverview(false);
  }

  function showOverview(animate = true) {
    if (!map) return;
    const desktop = window.innerWidth > 700;
    map.fitBounds(overviewBounds, {
      paddingTopLeft: desktop ? [420, 85] : [18, 70],
      paddingBottomRight: desktop ? [45, 125] : [18, 330],
      animate: animate && !reduceMotion,
      duration: 0.85
    });
  }

  function interpolate(from, to, progress) {
    return [
      from[0] + (to[0] - from[0]) * progress,
      from[1] + (to[1] - from[1]) * progress
    ];
  }

  function easeInOut(progress) {
    return progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  }

  function moveShip(fromIndex, toIndex, onComplete) {
    window.cancelAnimationFrame(animationFrame);
    const coordinates = routeCoordinates();
    if (fromIndex < 0 || fromIndex === toIndex || reduceMotion) {
      shipMarker.setLatLng(coordinates[toIndex]);
      setCompletedRoute(toIndex);
      routeActiveSegment.setLatLngs([]);
      onComplete();
      return;
    }

    const path = traversalCoordinates(fromIndex, toIndex);
    if (toIndex < fromIndex) setCompletedRoute(toIndex);
    const segmentLengths = [];
    let totalLength = 0;
    for (let index = 0; index < path.length - 1; index += 1) {
      const distance = map.distance(path[index], path[index + 1]);
      segmentLengths.push(distance);
      totalLength += distance;
    }

    const shipElement = shipMarker.getElement()?.querySelector(".ship-marker");
    shipElement?.classList.add("sailing");
    const duration = Math.min(2800, 850 + Math.abs(toIndex - fromIndex) * 170 + Math.max(0, path.length - 2) * 220);
    const startTime = performance.now();

    const frame = (now) => {
      const rawProgress = Math.min(1, (now - startTime) / duration);
      let remaining = easeInOut(rawProgress) * totalLength;
      let segment = 0;
      while (segment < segmentLengths.length - 1 && remaining > segmentLengths[segment]) {
        remaining -= segmentLengths[segment];
        segment += 1;
      }
      const localProgress = segmentLengths[segment] ? Math.min(1, remaining / segmentLengths[segment]) : 1;
      const current = interpolate(path[segment], path[segment + 1], localProgress);
      shipMarker.setLatLng(current);
      routeActiveSegment.setLatLngs([...path.slice(0, segment + 1), current]);

      if (rawProgress < 1) {
        animationFrame = window.requestAnimationFrame(frame);
      } else {
        shipElement?.classList.remove("sailing");
        shipMarker.setLatLng(coordinates[toIndex]);
        setCompletedRoute(toIndex);
        routeActiveSegment.setLatLngs([]);
        onComplete();
      }
    };

    animationFrame = window.requestAnimationFrame(frame);
  }

  function updateMarkerStates(index) {
    mapMarkers.forEach((marker, markerIndex) => {
      const element = marker.getElement();
      if (!element) return;
      element.classList.toggle("visited", markerIndex < index);
      element.classList.toggle("active", markerIndex === index);
      if (markerIndex === index) marker.openTooltip();
      else marker.closeTooltip();
    });

    ui.timeline.querySelectorAll(".timeline-node").forEach((node, nodeIndex) => {
      node.classList.toggle("visited", nodeIndex < index);
      node.classList.toggle("active", nodeIndex === index);
      node.setAttribute("aria-current", nodeIndex === index ? "step" : "false");
    });
    const percentage = index <= 0 ? 0 : (index / (events.length - 1)) * 93;
    ui.timeline.style.setProperty("--timeline-progress", `${percentage}%`);
  }

  function updateEventVisual(event, index) {
    const media = eventImages[event.id];
    if (!media) {
      ui.eventVisual.className = "event-visual fallback";
      ui.eventVisual.innerHTML = motifSvg(event.motif);
      return;
    }

    const imageUrl = commonsImageUrl(media.file);
    const pageUrl = commonsPageUrl(media.file);
    ui.eventVisual.className = "event-visual artwork loading";
    ui.eventVisual.innerHTML = `
      <img src="${imageUrl}" alt="${media.caption}" decoding="async" style="object-position: ${media.position || "center"}" />
      <div class="visual-shade" aria-hidden="true"></div>
      <figcaption>
        <span>${media.caption}</span>
        <a href="${pageUrl}" target="_blank" rel="noopener noreferrer" title="在 Wikimedia Commons 查看图片来源">${media.credit} ↗</a>
      </figcaption>
      <div class="visual-loading" aria-hidden="true"><span></span><span></span><span></span></div>
    `;

    const image = $("img", ui.eventVisual);
    image.addEventListener("load", () => {
      if (!image.isConnected) return;
      ui.eventVisual.classList.remove("loading");
      ui.eventVisual.classList.add("loaded");
    }, { once: true });
    image.addEventListener("error", () => {
      if (!image.isConnected) return;
      ui.eventVisual.className = "event-visual fallback";
      ui.eventVisual.innerHTML = `${motifSvg(event.motif)}<span class="visual-fallback-note">神话画作暂时无法载入</span>`;
    }, { once: true });

    const preload = () => {
      [events[index + 1], events[index + 2]].filter(Boolean).forEach((nextEvent) => {
        const nextMedia = eventImages[nextEvent.id];
        if (!nextMedia) return;
        const nextImage = new Image();
        nextImage.src = commonsImageUrl(nextMedia.file);
      });
    };
    if ("requestIdleCallback" in window) window.requestIdleCallback(preload, { timeout: 1000 });
    else window.setTimeout(preload, 250);
  }

  function updateEventPanel(event, index) {
    ui.eventPanel.classList.remove("changing");
    void ui.eventPanel.offsetWidth;
    ui.eventPanel.classList.add("changing");
    ui.eventPanel.querySelector(".event-panel-inner").scrollTop = 0;
    ui.eventNumber.textContent = pad(event.order);
    ui.eventTime.textContent = event.time;
    ui.eventStage.textContent = event.stage;
    ui.eventName.textContent = event.name;
    ui.eventGreek.textContent = event.greek;
    ui.eventLocation.textContent = event.location;
    ui.eventLocationBasis.textContent = event.locationBasis;
    ui.eventLocationBasis.className = `confidence-${event.locationConfidence}`;
    updateEventVisual(event, index);
    ui.eventSummary.textContent = event.summary;
    ui.eventChoice.textContent = event.choice;
    ui.eventQuote.textContent = `“${event.quote}”`;
    ui.statusStage.textContent = event.stage;
    ui.statusCurrent.textContent = pad(event.order);
    ui.timelineTitle.textContent = `${pad(event.order)} · ${event.name}`;
    const nextEvent = events[index + 1];
    ui.timelineDistance.textContent = nextEvent ? `${event.greek} → ${nextEvent.greek}` : "ΙΘΑΚΗ · HOMECOMING";
    ui.previous.disabled = index === 0;
    ui.next.disabled = index === events.length - 1;
  }

  function startVoyage(index = 0) {
    if (!started) {
      started = true;
      ui.voyage.classList.add("started");
      ui.intro.setAttribute("aria-hidden", "true");
      ui.eventPanel.setAttribute("aria-hidden", "false");
      shipMarker.setOpacity(1);
    }
    selectEvent(index);
  }

  function selectEvent(index, options = {}) {
    if (!events.length) return;
    const nextIndex = Math.max(0, Math.min(events.length - 1, index));
    if (options.manual) stopAutoplay();
    if (!started) {
      startVoyage(nextIndex);
      return;
    }

    hideEnding();
    const fromIndex = activeIndex;
    const coordinates = routeCoordinates();
    window.cancelAnimationFrame(animationFrame);
    shipMarker.getElement()?.querySelector(".ship-marker")?.classList.remove("sailing");
    if (fromIndex >= 0) {
      shipMarker.setLatLng(coordinates[fromIndex]);
      setCompletedRoute(fromIndex);
    }
    routeActiveSegment.setLatLngs([]);
    activeIndex = nextIndex;
    updateEventPanel(events[nextIndex], nextIndex);
    updateMarkerStates(nextIndex);
    moveShip(fromIndex, nextIndex, () => {
      if (nextIndex === events.length - 1 && activeIndex === nextIndex) {
        window.setTimeout(showEnding, reduceMotion ? 50 : 600);
      }
    });
  }

  function resetToIntro() {
    stopAutoplay();
    window.cancelAnimationFrame(animationFrame);
    map.stop();
    started = false;
    activeIndex = -1;
    ui.voyage.classList.remove("started");
    ui.intro.setAttribute("aria-hidden", "false");
    ui.eventPanel.setAttribute("aria-hidden", "true");
    ui.statusStage.textContent = "一场持续十年的返乡航行";
    ui.statusCurrent.textContent = "00";
    ui.timelineTitle.textContent = "选择启航，开始旅程";
    ui.timelineDistance.textContent = "TROY → ITHACA";
    ui.previous.disabled = true;
    ui.next.disabled = false;
    ui.timeline.style.setProperty("--timeline-progress", "0%");
    ui.timeline.querySelectorAll(".timeline-node").forEach((node) => node.classList.remove("active", "visited"));
    mapMarkers.forEach((marker) => {
      marker.closeTooltip();
      marker.getElement()?.classList.remove("active", "visited");
    });
    setCompletedRoute(-1);
    routeActiveSegment.setLatLngs([]);
    shipMarker.setLatLng(routeCoordinates()[0]);
    shipMarker.setOpacity(0);
    hideEnding();
    showOverview();
  }

  function showEnding() {
    if (activeIndex !== events.length - 1) return;
    stopAutoplay();
    ui.ending.classList.add("visible");
    ui.ending.setAttribute("aria-hidden", "false");
    ui.endingClose.focus({ preventScroll: true });
  }

  function hideEnding() {
    ui.ending.classList.remove("visible");
    ui.ending.setAttribute("aria-hidden", "true");
  }

  function scheduleAutoplay() {
    window.clearTimeout(autoTimer);
    if (!autoPlaying) return;
    if (activeIndex >= events.length - 1) {
      stopAutoplay();
      showEnding();
      return;
    }
    autoTimer = window.setTimeout(() => {
      selectEvent(activeIndex + 1);
      scheduleAutoplay();
    }, reduceMotion ? 1400 : 3800);
  }

  function startAutoplay() {
    if (autoPlaying) return;
    autoPlaying = true;
    ui.autoplay.setAttribute("aria-pressed", "true");
    ui.autoplay.setAttribute("aria-label", "暂停自动播放");
    if (!started) startVoyage(0);
    scheduleAutoplay();
  }

  function stopAutoplay() {
    autoPlaying = false;
    window.clearTimeout(autoTimer);
    autoTimer = 0;
    ui.autoplay.setAttribute("aria-pressed", "false");
    ui.autoplay.setAttribute("aria-label", "自动播放旅程");
  }

  function toggleAutoplay() {
    if (autoPlaying) stopAutoplay();
    else startAutoplay();
  }

  function createOceanSound() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    const context = new AudioContext();
    const seconds = 4;
    const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
    const channel = buffer.getChannelData(0);
    let last = 0;
    for (let index = 0; index < channel.length; index += 1) {
      const white = Math.random() * 2 - 1;
      last = last * 0.985 + white * 0.015;
      const swell = 0.3 + Math.sin((index / channel.length) * Math.PI * 4) * 0.16;
      channel[index] = last * swell * 2.4;
    }
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = buffer;
    source.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = 520;
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(context.destination);
    source.start();
    return { context, gain };
  }

  async function toggleSound() {
    if (!oceanSound) oceanSound = createOceanSound();
    if (!oceanSound) return;
    if (oceanSound.context.state === "suspended") await oceanSound.context.resume();
    const on = ui.sound.getAttribute("aria-pressed") !== "true";
    const now = oceanSound.context.currentTime;
    oceanSound.gain.gain.cancelScheduledValues(now);
    oceanSound.gain.gain.linearRampToValueAtTime(on ? 0.15 : 0, now + 0.7);
    ui.sound.setAttribute("aria-pressed", String(on));
    ui.sound.setAttribute("aria-label", on ? "关闭海浪环境音" : "开启海浪环境音");
  }

  function setupControls() {
    ui.begin.addEventListener("click", () => startVoyage(0));
    ui.brand.addEventListener("click", (event) => {
      event.preventDefault();
      resetToIntro();
    });
    ui.previous.addEventListener("click", () => {
      if (activeIndex > 0) selectEvent(activeIndex - 1, { manual: true });
    });
    ui.next.addEventListener("click", () => {
      if (!started) startVoyage(0);
      else if (activeIndex < events.length - 1) selectEvent(activeIndex + 1, { manual: true });
    });
    ui.autoplay.addEventListener("click", toggleAutoplay);
    ui.overview.addEventListener("click", () => showOverview());
    ui.sound.addEventListener("click", toggleSound);
    ui.endingClose.addEventListener("click", hideEnding);
    ui.replay.addEventListener("click", () => {
      hideEnding();
      activeIndex = -1;
      setCompletedRoute(-1);
      routeActiveSegment.setLatLngs([]);
      shipMarker.setLatLng(routeCoordinates()[0]);
      selectEvent(0);
    });

    window.addEventListener("resize", () => {
      map.invalidateSize({ debounceMoveend: true });
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && ui.ending.classList.contains("visible")) {
        hideEnding();
        return;
      }
      if (event.target.closest("button, a")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (!started) startVoyage(0);
        else if (activeIndex < events.length - 1) selectEvent(activeIndex + 1, { manual: true });
      } else if (event.key === "ArrowLeft" && activeIndex > 0) {
        event.preventDefault();
        selectEvent(activeIndex - 1, { manual: true });
      } else if (event.key === " ") {
        event.preventDefault();
        toggleAutoplay();
      }
    });
  }

  function showLoadError(message) {
    ui.loading.classList.add("error");
    ui.loading.innerHTML = `<span class="loading-ship">!</span><p>${message}</p>`;
  }

  async function init() {
    if (!window.L) {
      showLoadError("地图组件加载失败，请检查网络连接后刷新页面");
      return;
    }
    try {
      const response = await fetch("data/journey.json?v=12");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      events = await response.json();
      buildTimeline();
      buildMap();
      setupControls();
      window.setTimeout(() => ui.loading.classList.add("hidden"), 450);
    } catch (error) {
      console.error("Failed to initialize voyage:", error);
      showLoadError("航程数据加载失败，请通过本地服务器打开项目");
    }
  }

  init();
})();
