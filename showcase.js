// The HTML contains all projects and translations. The carousel selects which one to show.
(() => {
  const section = document.getElementById("projects");
  if (!section) return;

  const stage = section.querySelector(".stage");
  const slides = [...section.querySelectorAll(".project-slide")];
  if (!stage || !slides.length) return;

  const picks = [...section.querySelectorAll(".showcase-picks .game-pick")];
  const projectIndex = document.getElementById("projectIndex");
  const projectStatus = document.getElementById("projectStatus");
  const dialog = document.getElementById("projectDialog");
  const shotImage = document.getElementById("shotImage");
  const previousShot = document.getElementById("prevShot");
  const nextShot = document.getElementById("nextShot");
  const store = document.getElementById("dialogStore");
  let selected = 0;
  let shot = 0;
  let opener;
  let pagePosition;

  const pad = number => String(number).padStart(2, "0");
  const fromHash = hash => slides.findIndex(slide => "#" + slide.id === hash);
  const wrap = (index, length) => (index + length) % length;
  const slideText = selector => slides[selected].querySelector(selector).textContent.trim();

  function announceProject() {
    const position = document.documentElement.lang === "en"
      ? `project ${selected + 1} of ${slides.length}`
      : `progetto ${selected + 1} di ${slides.length}`;
    projectStatus.textContent = `${slideText(".slide-title")}, ${position}`;
  }

  function select(index, updateUrl = true) {
    selected = wrap(index, slides.length);
    const hash = "#" + slides[selected].id;
    for (const [i, slide] of slides.entries()) {
      slide.hidden = i !== selected;
      slide.classList.toggle("is-active", i === selected);
    }
    for (const pick of picks) {
      const current = pick.hash === hash;
      pick.classList.toggle("is-active", current);
      if (current) pick.setAttribute("aria-current", "true");
      else pick.removeAttribute("aria-current");
    }
    projectIndex.textContent = `${pad(selected + 1)} / ${pad(slides.length)}`;
    if (updateUrl) {
      // Changing the fragment through location.hash would scroll the stage on every selection.
      if (location.hash !== hash && location.protocol !== "file:") {
        history.replaceState(history.state, "", hash);
      }
      announceProject();
    }
  }

  for (const pick of picks) {
    pick.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      select(fromHash(pick.hash));
    });
    pick.addEventListener("keydown", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const index = fromHash(pick.hash);
      const destinations = {
        ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1
      };
      if (!(event.key in destinations)) return;
      event.preventDefault();
      select(destinations[event.key]);
      picks.find(item => fromHash(item.hash) === selected).focus({ preventScroll: true });
    });
  }
  document.getElementById("prevProject").addEventListener("click", () => select(selected - 1));
  document.getElementById("nextProject").addEventListener("click", () => select(selected + 1));
  window.addEventListener("hashchange", () => {
    const index = fromHash(location.hash);
    if (index >= 0) select(index, false);
  });

  let touchStart;
  stage.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || !event.isPrimary ||
        event.target.closest("a, button, input, video")) return;
    touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  stage.addEventListener("pointercancel", () => { touchStart = null; });
  stage.addEventListener("pointerup", event => {
    if (!touchStart || touchStart.id !== event.pointerId) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      select(selected + (dx < 0 ? 1 : -1));
    }
  });

  function showShot(index) {
    const images = slides[selected].querySelectorAll(".shot-list a");
    shot = wrap(index, images.length);
    const caption = images[shot].textContent.trim();
    shotImage.src = images[shot].href;
    shotImage.alt = caption;
    document.getElementById("shotCaption").textContent = caption;
    document.getElementById("shotIndex").textContent = `${pad(shot + 1)} / ${pad(images.length)}`;
    previousShot.disabled = nextShot.disabled = images.length < 2;
  }

  function fillDialog() {
    const slide = slides[selected];
    document.getElementById("dialogTitle").textContent = slideText(".slide-title");
    document.getElementById("dialogMeta").replaceChildren(
      ...[...slide.querySelector(".project-meta").childNodes].map(node => node.cloneNode(true))
    );
    document.getElementById("dialogDescription").textContent = slideText(".long-description");
    const tags = [...slide.querySelectorAll(".detail-tags li")].map(item => {
      const tag = document.createElement("li");
      tag.textContent = item.textContent.trim();
      return tag;
    });
    document.getElementById("dialogTags").replaceChildren(...tags);
    const link = slide.querySelector(".store-link");
    store.href = link.href;
    store.querySelector("[data-store-label]").textContent = link.textContent.trim();
    showShot(shot);
  }

  for (const [index, slide] of slides.entries()) {
    const button = slide.querySelector(".open-project");
    button.addEventListener("click", () => {
      if (dialog.open) return;
      select(index, false);
      opener = button;
      shot = 0;
      fillDialog();
      pagePosition = {
        x: window.scrollX, y: window.scrollY, overflow: document.documentElement.style.overflow
      };
      document.documentElement.style.overflow = "hidden";
      dialog.showModal();
      dialog.scrollTop = 0;
      document.getElementById("closeProject").focus({ preventScroll: true });
    });
  }

  previousShot.addEventListener("click", () => showShot(shot - 1));
  nextShot.addEventListener("click", () => showShot(shot + 1));
  dialog.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showShot(shot + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  document.getElementById("closeProject").addEventListener("click", () => dialog.close());
  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  }
  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", event => { pressedBackdrop = isBackdrop(event); });
  dialog.addEventListener("click", event => {
    if (pressedBackdrop && isBackdrop(event)) dialog.close();
    pressedBackdrop = false;
  });
  // The native Escape action and both click actions all dispatch the same close event.
  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = pagePosition.overflow;
    opener.focus({ preventScroll: true });
    window.scrollTo({ left: pagePosition.x, top: pagePosition.y, behavior: "instant" });
  });

  function refreshLanguage() {
    if (projectStatus.textContent) announceProject();
    if (dialog.open) fillDialog();
  }
  new MutationObserver(refreshLanguage).observe(document.documentElement, {
    attributes: true, attributeFilter: ["lang"]
  });
  window.addEventListener("languagechange", refreshLanguage, true);
  select(Math.max(0, fromHash(location.hash)), false);
})();
