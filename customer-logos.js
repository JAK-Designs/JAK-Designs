// Add original customer artwork cropped to its visible bounds.
// Each entry has a name and a relative src, such as "logos/customer.webp".
const clientLogos = [];
const slotCount = Math.max(12, clientLogos.length);
const pixelsPerSecond = 34;

const section = document.querySelector("#customers");
const viewport = section.querySelector("#customer-logo-strip");
const original = section.querySelector("[data-logo-list]");
const duplicate = section.querySelector("[data-logo-copy]");
const motionButton = section.querySelector("[data-logo-motion]");
const motionLabel = section.querySelector("[data-logo-motion-label]");
const note = section.querySelector("[data-logo-note]");
const help = section.querySelector("#customer-logo-help");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const placeholderSlots = new Set();
const slotLabels = Array.from({ length: slotCount }, (_, index) =>
  String(index + 1).padStart(2, "0")
);

function updateNote() {
  const remaining = placeholderSlots.size;
  note.hidden = remaining === 0;
  note.textContent = remaining === slotCount
    ? "Customer logo artwork is pending. The tiles below are placeholders."
    : "Labelled placeholders are reserved for artwork still to come.";
}

function showPlaceholder(tile, label) {
  tile.dataset.placeholder = "";
  const icon = document.createElement("span");
  icon.className = "customer-logo-icon";
  icon.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.textContent = "Placeholder " + label;
  tile.replaceChildren(icon, text);
  placeholderSlots.add(label);
  updateNote();
}

function makeTile(logo, label, isDuplicate) {
  const tile = document.createElement("li");
  tile.className = "customer-logo-tile";
  if (!logo) {
    showPlaceholder(tile, label);
    return tile;
  }

  const image = document.createElement("img");
  image.alt = isDuplicate ? "" : logo.name;
  image.decoding = "async";
  image.addEventListener("error", () => showPlaceholder(tile, label), { once: true });
  image.src = logo.src;
  tile.append(image);
  return tile;
}

slotLabels.forEach((label, index) => {
  original.append(makeTile(clientLogos[index], label, false));
  duplicate.append(makeTile(clientLogos[index], label, true));
});
viewport.hidden = false;
help.hidden = false;
motionButton.hidden = false;

let playing = !reducedMotion.matches;
let visible = false;
let frame = 0;
let previousTime = null;
let loopWidth = 0;
let position = 0;
let touchStart = null;

function advance(time) {
  if (previousTime !== null) {
    const elapsed = Math.min(time - previousTime, 50);
    position = (position + pixelsPerSecond * elapsed / 1000) % loopWidth;
    viewport.scrollLeft = Math.min(Math.round(position), loopWidth - 1);
  }
  previousTime = time;
  frame = requestAnimationFrame(advance);
}

function syncAnimation() {
  const shouldRun = playing && visible && !document.hidden && !touchStart && loopWidth > 0;
  if (shouldRun && !frame) {
    position = viewport.scrollLeft % loopWidth;
    frame = requestAnimationFrame(advance);
  } else if (!shouldRun && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = null;
  }
}

function setPlaying(next) {
  playing = next;
  motionButton.dataset.playing = String(playing);
  motionLabel.textContent = playing ? "Pause scrolling" : "Play scrolling";
  syncAnimation();
}

function measureLoop() {
  loopWidth = duplicate.offsetLeft - original.offsetLeft;
  position = loopWidth ? viewport.scrollLeft % loopWidth : 0;
  syncAnimation();
}

motionButton.addEventListener("click", () => setPlaying(!playing));
viewport.addEventListener("wheel", (event) => {
  if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
    setPlaying(false);
  }
}, { passive: true });

viewport.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const step = original.children[1].offsetLeft - original.children[0].offsetLeft;
  event.preventDefault();
  setPlaying(false);
  viewport.scrollLeft += event.key === "ArrowLeft" ? -step : step;
});

viewport.addEventListener("touchstart", (event) => {
  if (event.touches.length !== 1) return;
  touchStart = event.touches[0];
  syncAnimation();
}, { passive: true });

viewport.addEventListener("touchmove", (event) => {
  if (!touchStart || event.touches.length !== 1) return;
  const { clientX, clientY } = event.touches[0];
  const horizontal = Math.abs(clientX - touchStart.clientX);
  const vertical = Math.abs(clientY - touchStart.clientY);
  if (horizontal >= 8 && horizontal > vertical && playing) setPlaying(false);
}, { passive: true });

function endTouch() {
  touchStart = null;
  syncAnimation();
}

viewport.addEventListener("touchend", endTouch, { passive: true });
viewport.addEventListener("touchcancel", endTouch, { passive: true });
document.addEventListener("visibilitychange", syncAnimation);
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) setPlaying(false);
});

new ResizeObserver(measureLoop).observe(viewport);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncAnimation();
}).observe(viewport);

setPlaying(playing);
measureLoop();
