/* =========================================================
   YOUR VIDEOS: edit this list only.
   youtube  : paste the video's link from YouTube
   category : "stage-play", "skit" or "holiday"
   ========================================================= */
const videos = [
  {
    youtube: "https://www.youtube.com/live/Ib__MoPRASg?si=JZUAkCob6xQof_MO",
    title: "Arrows Of The Almighty",
    category: "stage-play",
    year: "2025",
    scripture: "Psalm 127:4-5",
    description: "One or two lines about the story.",
    cast: "Names of cast and crew",
  },
  {
    youtube: "PASTE_YOUTUBE_LINK_HERE",
    title: "Title of short skit",
    category: "skit",
    year: "2026",
    scripture: "Luke 10:25-37",
    description: "One or two lines about the story.",
    cast: "Names of cast and crew",
  },
  {
    youtube: "PASTE_YOUTUBE_LINK_HERE",
    title: "Title of holiday special",
    category: "holiday",
    year: "2026",
    scripture: "Luke 2:1-20",
    description: "One or two lines about the story.",
    cast: "Names of cast and crew",
  },
];

/* ========== No need to edit below this line ========== */
const categoryNames = {
  "stage-play": "Stage Play",
  skit: "Short Skit",
  holiday: "Holiday Special",
};

const $ = (id) => document.getElementById(id);

// Accepts a full YouTube link (watch, youtu.be, shorts, live, embed) or a video ID
function getVideoId(link) {
  const match = link.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/);
  if (match) return match[1];
  return /^[\w-]{11}$/.test(link) ? link : null;
}

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

/* ---------- Video cards ---------- */
function renderVideos(filter = "all") {
  const grid = $("videoGrid");
  grid.innerHTML = "";
  const list = videos.filter((v) => filter === "all" || v.category === filter);

  list.forEach((video) => {
    const card = createElement("article", "video-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Play " + video.title);

    const thumb = createElement("div", "video-thumb");
    const id = getVideoId(video.youtube);
    if (id) {
      const img = createElement("img");
      img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
      img.alt = "";
      img.loading = "lazy";
      thumb.append(img);
    }
    const badge = createElement("div", "play-badge");
    badge.append(createElement("span", "play-icon", "▶"));
    thumb.append(badge);

    const top = createElement("div", "video-meta-top");
    top.append(
      createElement("span", "", categoryNames[video.category]),
      createElement("span", "", video.year)
    );
    const body = createElement("div", "video-body");
    body.append(
      top,
      createElement("h3", "video-title", video.title),
      createElement("p", "video-desc", video.description),
      createElement("div", "video-scripture", video.scripture)
    );

    card.append(thumb, body);
    card.addEventListener("click", () => openModal(video, card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(video, card);
      }
    });
    grid.append(card);
  });

  if (!list.length) {
    grid.append(createElement("p", "section-subtitle", "No videos here yet."));
  }
}

/* ---------- Filter buttons ---------- */
$("filterBar").addEventListener("click", (e) => {
  const button = e.target.closest(".filter-btn");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === button));
  renderVideos(button.dataset.category);
});

/* ---------- Popup player ---------- */
let lastCard = null;

function openModal(video, card) {
  lastCard = card;
  $("modalTitle").textContent = video.title;
  $("modalDesc").textContent = video.description;
  $("modalCategory").textContent = categoryNames[video.category];
  $("modalYear").textContent = video.year;
  $("modalScripture").textContent = video.scripture;
  $("modalCast").textContent = video.cast;

  const player = $("modalPlayer");
  player.innerHTML = "";
  const id = getVideoId(video.youtube);
  if (id) {
    const frame = createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    frame.title = video.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    player.append(frame);
  } else {
    const note = createElement("p", "section-subtitle", "Video coming soon.");
    note.style.padding = "4rem 2rem";
    player.append(note);
  }

  $("videoModal").classList.add("open");
  document.body.classList.add("modal-open");
  $("closeModal").focus();
}

function closeModal() {
  $("videoModal").classList.remove("open");
  document.body.classList.remove("modal-open");
  $("modalPlayer").innerHTML = ""; // stops the video and sound
  if (lastCard) lastCard.focus();
}

$("closeModal").addEventListener("click", closeModal);
$("videoModal").addEventListener("click", (e) => {
  if (e.target === $("videoModal")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("videoModal").classList.contains("open")) closeModal();
});

/* ---------- Mobile menu and footer year ---------- */
$("menuToggle").addEventListener("click", () => $("navLinks").classList.toggle("active"));
$("navLinks").addEventListener("click", (e) => {
  if (e.target.closest("a")) $("navLinks").classList.remove("active");
});
$("year").textContent = new Date().getFullYear();

renderVideos();


/* ---------- Upcoming events slider ---------- */
/* ---------- Upcoming events slider ---------- */
{
  const slider = $("eventSlider");
  const count = slider.children.length;
  let hovering = false;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let settleTimer;

  // A copy of the first event sits at the end, so the last one can slide forward into it
  const copy = slider.children[0].cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  copy.inert = true;
  slider.append(copy);

  const width = () => slider.children[0].offsetWidth + 16; // 16 = gap
  const index = () => Math.round(slider.scrollLeft / width());
  const goTo = (i, behavior = "smooth") => slider.scrollTo({ left: i * width(), behavior });

  const next = () => {
    let i = index();
    if (i >= count) {
      goTo(0, "instant");
      i = 0;
    }
    goTo(i + 1);
  };

  const previous = () => {
    let i = index();
    if (i <= 0) {
      goTo(count, "instant");
      i = count;
    }
    goTo(i - 1);
  };

  // Once the copy is fully in view, jump to the real first event (looks identical)
  slider.addEventListener("scroll", () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      if (index() >= count) goTo(0, "instant");
    }, 150);
  });

  const showLabel = () => ($("pauseEvent").textContent = paused ? "Play" : "Pause");
  showLabel();

  $("prevEvent").addEventListener("click", previous);
  $("nextEvent").addEventListener("click", next);
  $("pauseEvent").addEventListener("click", () => {
    paused = !paused;
    showLabel();
  });
  slider.addEventListener("pointerenter", () => (hovering = true));
  slider.addEventListener("pointerleave", () => (hovering = false));

  setInterval(() => {
    if (!paused && !hovering && count > 1) next();
  }, 4000);
}