const english = {
  "nav.skip": "Skip to content",
  "hero.role": "C# Programmer",
  "nav.projects": "Projects",
  "nav.about": "Profile",
  "nav.contact": "Contact",
  "nav.message": "Get in touch",
  "main.title": "Cosimo Benvenuti’s game portfolio",
  "game.harvest.summary": "A village beneath a red moon. A notebook waiting for a name. What would you sacrifice to stay alive?",
  "game.open": "Explore project",
  "game.harvest.description": "A first-person dark fantasy simulation. Explore the village and choose whom to sacrifice by writing a name in your notebook. Each choice buys you more time.",
  "game.harvest.tag0": "First-person",
  "game.harvest.tag1": "Single-player",
  "game.harvest.shot0": "The village beneath a red moon.",
  "game.harvest.shot1": "A hooded figure looms over the rooftops.",
  "game.harvest.shot2": "A name takes shape in the open notebook.",
  "game.timeater.summary": "Pixel-art combat and a branching story. Time itself is the resource at your disposal.",
  "game.timeater.description": "A 2D action roguelike built around time manipulation and a branching narrative. As a freelance game programmer at GFCreativeLab, I work with the creative team on its mechanics and gameplay systems.",
  "game.timeater.shot0": "Two figures stand at the foot of the mountains beneath a copper sky.",
  "game.timeater.shot1": "A fight against an armored creature among the ruins.",
  "game.talpa.summary": "Moles to whack, a hammer to discover, and a world born from a child’s dreams.",
  "game.talpa.description": "A 2D arcade game inspired by whack-a-mole. In the protagonist’s dreams, a hammer can turn into the legendary Mjölnir.",
  "game.talpa.shot0": "A hammer crackling with blue energy strikes the moles.",
  "game.talpa.shot1": "Moles emerge from containers in a workshop lit by two lamps.",
  "game.munchymals.summary": "Pick an animal and enter the maze. A third-person mobile arcade game inspired by Pac-Man.",
  "game.munchymals.description": "A 3D arcade game for mobile. Explore colorful mazes, pick up items and collect new playable animals.",
  "game.munchymals.shot0": "A purple dinosaur makes its way through a green maze.",
  "game.munchymals.shot1": "A cat explores a colorful maze filled with other animals and treats.",
  "game.prev": "Previous project",
  "game.next": "Next project",
  "game.pick": "Choose a project",
  "media.harvest": "Harvest Souls video",
  "media.timeater": "Timeater video",
  "media.talpa": "TALPA screenshot showing the hammer and the moles",
  "media.demo3": "Development video 1",
  "media.demo1": "Development video 2",
  "media.demo2": "Development video 3",
  "hero.bio": "I have over five years of experience in gameplay programming. I work with Unity, Unreal Engine and Godot, and my skills include procedural animation. At Kodland, I teach Unity and C# and tutor students in Python.",
  "hero.cv": "Download CV",
  "nav.skills": "Skills",
  "skill.procedural": "Procedural animation",
  "skill.vibe": "Vibe coding (AI-assisted development)",
  "skill.mobile": "Mobile optimization",
  "cv.work.title": "Experience",
  "cv.work.gf.since": "February 2026",
  "cv.present": "present",
  "cv.work.gf.role": "Freelance Game Programmer",
  "cv.work.gf.description": "I build gameplay systems and mechanics for Timeater, working remotely with the creative team in Florence.",
  "cv.work.lead.description": "I lead the Unity team developing games for Android and iOS. I build gameplay mechanics, interfaces and in-app purchases, and optimize performance on mobile.",
  "cv.work.unity.since": "August 2025",
  "cv.work.unity.role": "Unity Instructor",
  "cv.work.unity.description": "I teach Unity and C# through hands-on lessons. I design exercises and give students individual feedback on their projects.",
  "cv.work.python.period": "Current role",
  "cv.work.python.role": "Python Tutor",
  "cv.work.python.description": "I tutor students who are learning to program in Python.",
  "cv.education.title": "Education",
  "cv.education.degree": "Bachelor’s Degree in Game Programming",
  "cv.education.itis": "ITIS Technical Institute · Computing and Programming",
  "cv.education.kaplan.period": "3 months",
  "cv.education.kaplan": "B2 English Course",
  "dialog.close": "Close project",
  "shot.prev": "Previous image",
  "shot.next": "Next image",
  "footer.top": "Back to top ↑"
};

// Keep the Italian HTML readable even when JavaScript is unavailable.
const translated = [...document.querySelectorAll("[data-i18n]")].map(element => ({
  element,
  key: element.dataset.i18n,
  italian: element.textContent.trim()
}));
const translatedLabels = [...document.querySelectorAll("[data-label]")].map(element => ({
  element,
  key: element.dataset.label,
  italian: element.getAttribute("aria-label")
}));
const cvLink = document.querySelector("[data-cv]");
const langToggle = document.getElementById("langToggle");

function setLanguage(language) {
  const lang = language === "en" ? "en" : "it";
  document.documentElement.lang = lang;
  for (const { element, key, italian } of translated) {
    element.textContent = lang === "en" ? english[key] : italian;
  }
  for (const { element, key, italian } of translatedLabels) {
    element.setAttribute("aria-label", lang === "en" ? english[key] : italian);
  }
  cvLink.href = `assets/Cosimo-Benvenuti-CV-${lang.toUpperCase()}.pdf`;
  cvLink.hreflang = lang;
  langToggle.setAttribute("aria-label", lang === "it" ? "Switch to English" : "Passa all’italiano");
  langToggle.lang = lang === "it" ? "en" : "it";
  document.dispatchEvent(new Event("languagechange"));
}

document.documentElement.classList.add("js");
let initialLanguage = "it";
try { initialLanguage = localStorage.getItem("cb-lang") || "it"; } catch { /* Storage is optional. */ }
setLanguage(initialLanguage);
langToggle.addEventListener("click", () => {
  const next = document.documentElement.lang === "it" ? "en" : "it";
  setLanguage(next);
  try { localStorage.setItem("cb-lang", next); } catch { /* Keep the choice for this page. */ }
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}
navToggle.addEventListener("click", () => {
  const open = !navLinks.classList.contains("open");
  setMenu(open);
  if (open) navLinks.querySelector("a").focus();
});
document.addEventListener("click", event => {
  if (event.target.closest("a") || !event.target.closest(".nav")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});
matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));
document.getElementById("year").textContent = new Date().getFullYear();
