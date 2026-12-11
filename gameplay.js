(() => {
  const section = document.getElementById("gameplay");
  if (!section) return;

  const player = section.querySelector("video");
  if (!player.canPlayType("video/mp4")) return; // The thumbnails remain direct media links.
  const still = document.getElementById("gameplay-still");
  const items = [...section.querySelectorAll(".gameplay-option")].map(link => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = link.className;
    button.setAttribute("aria-controls", "gameplay-view");
    button.append(...link.childNodes);
    link.replaceWith(button);
    return {
      button,
      isVideo: link.dataset.kind === "video",
      source: link.getAttribute("href"),
      poster: button.querySelector("img").getAttribute("src"),
      label: button.querySelector(".media-label")
    };
  });

  // The first thumbnail matches the media already rendered by the HTML.
  let current = items[0];
  function updateLabel() {
    if (current.isVideo) player.setAttribute("aria-labelledby", current.label.id);
    else still.alt = current.label.textContent;
  }

  function select(item) {
    if (item === current) return;
    const resume = current.isVideo && !player.paused && !player.ended;
    player.pause();
    current.button.setAttribute("aria-pressed", "false");
    current = item;
    current.button.setAttribute("aria-pressed", "true");
    player.hidden = !item.isVideo;
    still.hidden = item.isVideo;
    updateLabel();

    if (item.isVideo) {
      player.poster = item.poster;
      player.src = item.source;
      player.load();
      if (resume) player.play().catch(() => { /* Keep native controls available. */ });
    } else {
      player.removeAttribute("src");
      player.load();
      still.src = item.source;
    }
  }

  for (const item of items) {
    item.button.setAttribute("aria-pressed", String(item === current));
    item.button.addEventListener("click", () => select(item));
  }
  updateLabel();
  document.addEventListener("languagechange", updateLabel);
})();
