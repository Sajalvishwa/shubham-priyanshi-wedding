// Photos ko batch mein dikhata hai (default 24 per click)
const BATCH_SIZE = 24;

function renderGallery(grid, folder, count, label) {
  if (!grid || !count || count < 1) return;

  let shown = 0;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn load-more";
  grid.after(btn);

  function addBatch() {
    const end = Math.min(shown + BATCH_SIZE, count);

    for (let i = shown + 1; i <= end; i++) {
      const num = String(i).padStart(2, "0");

      const fig = document.createElement("figure");
      fig.className = "gallery-item";

      const img = document.createElement("img");
      img.src = `${folder}/photo-${num}.jpg`;
      img.alt = `${label} photo ${i}`;
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = () => {
        fig.style.display = "none";
      };

      fig.appendChild(img);
      grid.appendChild(fig);
    }

    shown = end;
    const left = count - shown;
    if (left > 0) {
      btn.textContent = `Aur photos dekhein (${left} baaki)`;
    } else {
      btn.remove();
    }
  }

  btn.addEventListener("click", addBatch);
  addBatch();
}
