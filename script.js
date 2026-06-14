const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const closeButton = lightbox?.querySelector(".lightbox-close");

document.querySelectorAll(".photo-button").forEach((button) => {
  button.addEventListener("click", () => {
    const fullImage = button.getAttribute("data-full");
    const preview = button.querySelector("img");

    if (!lightbox || !lightboxImage || !fullImage || !preview) {
      return;
    }

    lightboxImage.src = fullImage;
    lightboxImage.alt = preview.alt;
    lightbox.hidden = false;
    closeButton?.focus();
  });
});

document.querySelectorAll(".photobook-selection img").forEach((image) => {
  image.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) {
      return;
    }

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    closeButton?.focus();
  });

  image.setAttribute("tabindex", "0");
  image.setAttribute("role", "button");
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      image.click();
    }
  });
});

function closeLightbox() {
  if (!lightbox || !lightboxImage) {
    return;
  }

  lightbox.hidden = true;
  lightboxImage.src = "";
  lightboxImage.alt = "";
}

closeButton?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});

const timeNode = document.querySelector("#local-time");

function updateTime() {
  if (!timeNode) {
    return;
  }

  const formatter = new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  });

  timeNode.textContent = formatter.format(new Date());
}

updateTime();
setInterval(updateTime, 30_000);

const projectRail = document.querySelector(".project-rail");

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!projectRail) {
      return;
    }

    const direction = button.getAttribute("data-scroll") === "left" ? -1 : 1;
    projectRail.scrollBy({
      left: direction * Math.round(projectRail.clientWidth * 0.72),
      behavior: "smooth",
    });
  });
});

const sections = ["top", "about", "projects", "photography", "photobook", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

document.querySelectorAll("[data-page-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    const current = sections.reduce((best, section, index) => {
      const distance = Math.abs(section.getBoundingClientRect().top);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity }).index;

    const offset = button.getAttribute("data-page-jump") === "prev" ? -1 : 1;
    const next = Math.max(0, Math.min(sections.length - 1, current + offset));
    sections[next]?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
