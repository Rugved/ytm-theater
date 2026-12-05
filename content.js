(() => {
  // Leftover overlay from a previous version of the extension (after a reload).
  document.getElementById("ytm-theater")?.remove();

  const ICONS = {
    prev: '<svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
    exit: '<svg viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
  };

  // Native YouTube Music controls we forward clicks to.
  const NATIVE = {
    prev: "ytmusic-player-bar .previous-button",
    play: "ytmusic-player-bar #play-pause-button",
    next: "ytmusic-player-bar .next-button",
  };

  let active = false;
  let timer = null;
  let idleTimer = null;

  const root = document.createElement("div");
  root.id = "ytm-theater";
  root.innerHTML = `
    <div class="ytt-backdrop"></div>
    <button class="ytt-exit" title="Exit theater mode (Esc)">${ICONS.exit}</button>
    <img class="ytt-art" alt="" />
    <div class="ytt-controls">
      <button class="ytt-skip" data-act="prev" title="Previous">${ICONS.prev}</button>
      <button class="ytt-play" data-act="play" title="Play/Pause">${ICONS.play}</button>
      <button class="ytt-skip" data-act="next" title="Next">${ICONS.next}</button>
    </div>`;
  document.body.appendChild(root);

  const art = root.querySelector(".ytt-art");
  const backdrop = root.querySelector(".ytt-backdrop");
  const playBtn = root.querySelector(".ytt-play");

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.classList.contains("ytt-exit")) return setActive(false);
    document.querySelector(NATIVE[btn.dataset.act])?.click();
    setTimeout(refresh, 150);
  });

  function bestArtwork() {
    // Media Session usually has the highest-resolution artwork.
    const list = navigator.mediaSession?.metadata?.artwork;
    let src = list?.length ? list[list.length - 1].src : null;
    if (!src) src = document.querySelector("ytmusic-player-bar img.image")?.src;
    if (!src) return null;
    // Upscale googleusercontent thumbnails (…=w60-h60-l90-rj → w1200-h1200).
    return src.replace(/=w\d+-h\d+/, "=w1200-h1200");
  }

  function refresh() {
    const src = bestArtwork();
    if (src && art.src !== src) {
      art.src = src;
      backdrop.style.backgroundImage = `url("${src}")`;
    }
    const video = document.querySelector("video");
    const playing = video ? !video.paused : false;
    playBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
    playBtn.title = playing ? "Pause" : "Play";
  }

  function onMouseMove() {
    root.classList.remove("ytt-idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => root.classList.add("ytt-idle"), 2500);
  }

  function setActive(on) {
    active = on;
    document.documentElement.classList.toggle("ytm-theater-on", on);
    chrome.storage.local.set({ theaterOn: on });
    clearInterval(timer);
    if (on) {
      refresh();
      timer = setInterval(refresh, 1000);
      root.addEventListener("mousemove", onMouseMove);
      onMouseMove();
    } else {
      root.removeEventListener("mousemove", onMouseMove);
      clearTimeout(idleTimer);
    }
  }

  // Esc exits; YouTube Music's own shortcuts (space, j/k/l, etc.) keep working.
  document.addEventListener("keydown", (e) => {
    if (active && e.key === "Escape") setActive(false);
  });

  document.addEventListener("play", refresh, true);
  document.addEventListener("pause", refresh, true);

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "ytm-theater-toggle") setActive(!active);
  });

  chrome.storage.local.get("theaterOn", ({ theaterOn }) => {
    if (theaterOn) setActive(true);
  });
})();
