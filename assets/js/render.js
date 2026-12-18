const cfg = window.WEDDING_CONFIG;

// Text content
document.getElementById("coupleNames").textContent =
  `${cfg.groomName} & ${cfg.brideName}`;
document.getElementById("welcomeNames").textContent =
  `${cfg.groomName} & ${cfg.brideName}`;
document.getElementById("thanksNames").textContent =
  `${cfg.groomName} & ${cfg.brideName}`;
document.getElementById("tagline").textContent = cfg.tagline;

// Hero background
const hero = document.getElementById("hero");
if (cfg.heroImage) {
  hero.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.45)), url("${cfg.heroImage}")`;
  hero.style.backgroundSize = "cover";
  hero.style.backgroundPosition = "center";
  hero.style.backgroundRepeat = "no-repeat";
}

// Last Thanks section: same hero photo, thoda gehra overlay
const thanks = document.getElementById("thanks");
if (cfg.heroImage) {
  thanks.style.backgroundImage = `linear-gradient(rgba(40, 20, 0, 0.55), rgba(40, 20, 0, 0.65)), url("${cfg.heroImage}")`;
}

// Helper: folder se numbered photos ka grid banata hai
function addPhotos(grid, folder, count, label) {
  for (let i = 1; i <= count; i++) {
    const num = String(i).padStart(2, "0");
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    figure.innerHTML = `
      <img src="${folder}/photo-${num}.jpg"
           alt="${label} photo ${i}"
           loading="lazy"
           onerror="this.closest('.gallery-item').style.display='none'">`;
    grid.appendChild(figure);
  }
}

// Helper: Wedding ke liye arch frame photos
function addWeddingPhotos(list, folder, count, label) {
  for (let i = 1; i <= count; i++) {
    const num = String(i).padStart(2, "0");
    const figure = document.createElement("figure");
    figure.className = "wedding-item";
    figure.innerHTML = `
      <img src="${folder}/photo-${num}.jpg"
           alt="${label} photo ${i}"
           loading="lazy"
           onerror="this.closest('.wedding-item').style.display='none'">`;
    list.appendChild(figure);
  }
}

// Matapujan
const mp = cfg.matapujan;
if (mp) {
  document.getElementById("mpDate").textContent = mp.date;
  addPhotos(
    document.getElementById("matapujanPhotos"),
    mp.folder,
    mp.photoCount,
    "Matapujan",
  );
}

// Haldi
const haldi = cfg.haldi;
if (haldi) {
  document.getElementById("haldiDate").textContent = haldi.date;
  addPhotos(
    document.getElementById("haldiPhotos"),
    haldi.folder,
    haldi.photoCount,
    "Haldi",
  );
}

// Faldan
const faldan = cfg.faldan;
if (faldan) {
  document.getElementById("faldanDate").textContent = faldan.date;
  addPhotos(
    document.getElementById("faldanPhotos"),
    faldan.folder,
    faldan.photoCount,
    "Faldan",
  );
}

// Wedding
const wedding = cfg.wedding;
if (wedding) {
  document.getElementById("weddingDate").textContent = wedding.date;
  addWeddingPhotos(
    document.getElementById("weddingPhotos"),
    wedding.folder,
    wedding.photoCount,
    "Wedding",
  );
}

// Story chapters
fetch("data/story.json")
  .then((res) => res.json())
  .then((chapters) => {
    const wrap = document.getElementById("storyTimeline");
    chapters.forEach((ch, i) => {
      const reverse = i % 2 === 1 ? " reverse" : "";
      wrap.insertAdjacentHTML(
        "beforeend",
        `
        <section class="chapter${reverse}" id="chapter-${i + 1}">
          <div class="chapter-image">
            <img src="${ch.image}" alt="${ch.title}">
          </div>
          <div class="chapter-text">
            <span class="chapter-no">Chapter ${i + 1}</span>
            <h3>${ch.title}</h3>
            <p>${ch.text}</p>
          </div>
        </section>`,
      );
    });
  });
