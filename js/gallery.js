// A nap képekben – interaktív fotógaléria
// Szűrés kategóriákra, nagyított nézet, lapozás, billentyűzetkezelés.

// --- Adatmodell ---

const photosOfTheDay = [
  {
    id: 1,
    title: "Esett a hó a Normafán",
    description: "Lehullott az idei első budapesti hó.",
    category: "belfold",
    categoryLabel: "Belföld",
    date: "2025-12-01",
    thumb: "img/pexels_michaelast.jpg",
    full: "img/pexels_michaelast.jpg",
    caption: "Fotó: Michaela St. / Pexels"
  },
  {
    id: 2,
    title: "Amerika megépíti a világ legnagyobb autópályarendszerét",
    description: "A beruházás többezer milliárd dollárba kerül majd.",
    category: "kulfold",
    categoryLabel: "Külföld",
    date: "2025-12-01",
    thumb: "img/deva_darshan_pexels.jpg",
    full: "img/deva_darshan_pexels.jpg",
    caption: "Fotó: Deva Darshan / Pexels"
  },
  {
    id: 3,
    title: "Új megye 2-es focipálya épül",
    description: "A közbeszerzést még karácsony előtt kiírják.",
    category: "sport",
    categoryLabel: "Sport",
    date: "2025-12-01",
    thumb: "img/pexels_markus_spiske.jpg",
    full: "img/pexels_markus_spiske.jpg",
    caption: "Fotó: Markus Spiske / Pexels"
  },
  
  {
    id: 4,
    title: "Még mindig kérdéses a Sziget sorsa",
    description: "Nem tudni, jövőre megrendezik-e a legnépszerűbb hazai fesztivált.",
    category: "kult",
    categoryLabel: "Kult",
    date: "2025-12-01",
    thumb: "img/pexels_sebastian_ervi.jpg",
    full: "img/pexels_sebastian_ervi.jpg", 
    caption: "Fotó: Sebastian Ervi / Pexels"
  },
];

// --- Állapot ---

let currentFilter = "all";
let filteredPhotos = photosOfTheDay.slice();
let currentIndex = 0;

// --- Segédfüggvények ---

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
}

// --- Renderelés ---

function renderPhotoGrid() {
  const grid = document.getElementById("photo-grid");
  if (!grid) return;

  grid.innerHTML = "";

  filteredPhotos.forEach((photo, index) => {
    const card = document.createElement("article");
    card.className = "photo-card";
    card.dataset.index = index;

    card.innerHTML = `
      <div class="photo-card__image-wrapper">
        <img src="${photo.thumb}" alt="${photo.title}">
      </div>
      <div class="photo-card__body">
        <h3 class="photo-card__title">${photo.title}</h3>
        <p class="photo-card__meta">
          ${photo.categoryLabel} · ${formatDate(photo.date)}
        </p>
      </div>
    `;

    card.addEventListener("click", () => {
      openPhotoModal(index);
    });

    grid.appendChild(card);
  });
}

// --- Szűrés ---

function applyPhotoFilter(category) {
  currentFilter = category;

  if (category === "all") {
    filteredPhotos = photosOfTheDay.slice();
  } else {
    filteredPhotos = photosOfTheDay.filter(
      (photo) => photo.category === category
    );
  }

  const buttons = document.querySelectorAll(".photo-filter-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.category === category);
  });

  renderPhotoGrid();
}

// --- Modal (nagy kép) ---

function openPhotoModal(index) {
  const modal = document.getElementById("photo-modal");
  const imgEl = document.getElementById("photo-modal-image");
  const titleEl = document.getElementById("photo-modal-title");
  const descEl = document.getElementById("photo-modal-description");
  const catEl = document.getElementById("photo-modal-category");
  const dateEl = document.getElementById("photo-modal-date");

  if (!modal || !imgEl || !titleEl || !descEl || !catEl || !dateEl) return;
  if (index < 0 || index >= filteredPhotos.length) return;

  currentIndex = index;
  const photo = filteredPhotos[currentIndex];

  imgEl.src = photo.full;
  imgEl.alt = photo.title;
  titleEl.textContent = photo.title;
  descEl.textContent = photo.description;
  catEl.textContent = photo.categoryLabel;
  dateEl.textContent = formatDate(photo.date);
  
  const captionEl = document.getElementById("photo-modal-caption");
  captionEl.textContent = photo.caption || ""

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePhotoModal() {
  const modal = document.getElementById("photo-modal");
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showNextPhoto() {
  if (filteredPhotos.length === 0) return;
  const nextIndex = (currentIndex + 1) % filteredPhotos.length;
  openPhotoModal(nextIndex);
}

function showPrevPhoto() {
  if (filteredPhotos.length === 0) return;
  const prevIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
  openPhotoModal(prevIndex);
}

// --- Init / eseménykezelők ---

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("photo-grid");
  if (!grid) return; // ha ezen az oldalon nincs galéria, ne csináljon semmit

  // Szűrő gombok
  const filterButtons = document.querySelectorAll(".photo-filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      applyPhotoFilter(category);
    });
  });

  // Kezdéskor: minden kép
  applyPhotoFilter("all");

  const modal = document.getElementById("photo-modal");
  const prevBtn = document.getElementById("photo-modal-prev");
  const nextBtn = document.getElementById("photo-modal-next");
  const closeTriggers = document.querySelectorAll("[data-photo-modal-close]");

  if (prevBtn) {
    prevBtn.addEventListener("click", showPrevPhoto);
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", showNextPhoto);
  }

  closeTriggers.forEach((el) => {
    el.addEventListener("click", closePhotoModal);
  });

  // Billentyűzet: Esc = bezár, bal/jobb = lapozás
  document.addEventListener("keydown", (event) => {
    if (!modal || !modal.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closePhotoModal();
    } else if (event.key === "ArrowRight") {
      showNextPhoto();
    } else if (event.key === "ArrowLeft") {
      showPrevPhoto();
    }
  });
});
