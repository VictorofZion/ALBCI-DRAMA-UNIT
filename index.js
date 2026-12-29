// 1. PRODUCTIONS DATA (Replace youtubeId & thumbnail with your own church videos)
const productions = [
  {
    id: 1,
    title: "The Empty Chair",
    category: "stage-play",
    categoryLabel: "Stage Play",
    year: "2026",
    duration: "38 min",
    scripture: "Romans 8:28",
    description: "A moving family drama exploring grief, forgiveness, and unexpected restoration during a Sunday reunion.",
    cast: "Directed by David O. • Featuring Sarah A., Michael K., Grace T.",
    youtubeId: "aqz-KE-bpKQ", // Replace with your real YouTube video ID
    thumbnail: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Caught in the Corridor",
    category: "skit",
    categoryLabel: "Short Skit",
    year: "2026",
    duration: "7 min",
    scripture: "Proverbs 16:9",
    description: "A lighthearted youth Sunday skit about trusting God's timing when campus plans fall apart.",
    cast: "Written by Ruth B. • Featuring Daniel E., Joy M.",
    youtubeId: "YE7VzlLtp-4",
    thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Light in the Manger",
    category: "holiday",
    categoryLabel: "Holiday Special",
    year: "2025",
    duration: "45 min",
    scripture: "John 1:5",
    description: "Our annual Christmas Eve theatrical retelling set in modern times with live choir accompaniment.",
    cast: "Stage Design by Paul C. • Full Drama Ensemble",
    youtubeId: "aqz-KE-bpKQ",
    thumbnail: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=800&q=80"
  }
];

// 2. DOM REFERENCES
const videoGrid = document.getElementById("videoGrid");
const filterBar = document.getElementById("filterBar");
const videoModal = document.getElementById("videoModal");
const modalPlayer = document.getElementById("modalPlayer");
const closeModalBtn = document.getElementById("closeModal");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// 3. RENDER VIDEO CARDS
function renderVideos(category = "all") {
  const filtered = category === "all"
    ? productions
    : productions.filter(item => item.category === category);

  videoGrid.innerHTML = filtered.map(item => `
    <article class="video-card" data-id="${item.id}" tabindex="0" role="button" aria-label="Watch ${item.title}">
      <div class="video-thumb">
        <img src="${item.thumbnail}" alt="${item.title} stage photo" loading="lazy" />
        <div class="play-badge">
          <div class="play-icon">&#9654;</div>
        </div>
      </div>
      <div class="video-body">
        <div class="video-meta-top">
          <span>${item.categoryLabel}</span>
          <span>${item.duration}</span>
        </div>
        <h3 class="video-title">${item.title}</h3>
        <p class="video-desc">${item.description}</p>
        <div class="video-scripture">Scripture: <strong>${item.scripture}</strong> &bull; ${item.year}</div>
      </div>
    </article>
  `).join("");
}

// 4. OPEN & CLOSE MODAL
function openModal(productionId) {
  const item = productions.find(p => p.id === Number(productionId));
  if (!item) return;

  document.getElementById("modalCategory").textContent = item.categoryLabel;
  document.getElementById("modalYear").textContent = item.year;
  document.getElementById("modalScripture").textContent = item.scripture;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalDesc").textContent = item.description;
  document.getElementById("modalCast").textContent = item.cast;

  // Inject YouTube iframe
  modalPlayer.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0"
      title="${item.title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;

  videoModal.classList.add("open");
  document.body.classList.add("modal-open");
}

function closeModal() {
  videoModal.classList.remove("open");
  document.body.classList.remove("modal-open");
  // Clear iframe so video audio stops immediately
  modalPlayer.innerHTML = "";
}

// 5. EVENT LISTENERS
filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderVideos(btn.dataset.category);
});

videoGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".video-card");
  if (card) openModal(card.dataset.id);
});

videoGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".video-card");
    if (card) {
      e.preventDefault();
      openModal(card.dataset.id);
    }
  }
});

closeModalBtn.addEventListener("click", closeModal);
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && videoModal.classList.contains("open")) {
    closeModal();
  }
});

// Mobile Navigation Toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") navLinks.classList.remove("active");
});

// Initial render + footer year
document.getElementById("year").textContent = new Date().getFullYear();
renderVideos("all");