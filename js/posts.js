fetch("data/works.json", { cache: "no-store" }).then(r => r.json()).then(({ works }) => {
  if (!works.length) return;
  const items = works.slice().reverse();
  const STEP = 12;
  let shown = 0, cur = 0;

  const sec = document.createElement("section");
  sec.id = "designs";
  sec.innerHTML = '<h2>Designs</h2><div class="masonry"></div><button class="more"></button>';
  const wall = sec.querySelector(".masonry"), more = sec.querySelector(".more");

  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.innerHTML = '<img alt=""><p></p><a target="_blank" rel="noopener">Open full size</a>' +
    '<button class="prev" aria-label="Previous">&lsaquo;</button><button class="next" aria-label="Next">&rsaquo;</button><button class="close" aria-label="Close">&times;</button>';
  document.body.append(box);
  const bImg = box.querySelector("img"), bTitle = box.querySelector("p"), bLink = box.querySelector("a");

  const update = () => { const w = items[cur]; bImg.src = w.image; bImg.alt = w.title || "Design"; bTitle.textContent = w.title || ""; bLink.href = w.image; };
  const step = d => { cur = (cur + d + items.length) % items.length; update(); };
  const openAt = i => { cur = i; update(); box.showModal(); };
  box.querySelector(".prev").onclick = e => { e.stopPropagation(); step(-1); };
  box.querySelector(".next").onclick = e => { e.stopPropagation(); step(1); };
  box.querySelector(".close").onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
  box.onkeydown = e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };

  const show = () => {
    items.slice(shown, shown + STEP).forEach((w, i) => {
      const idx = shown + i;
      const fig = document.createElement("figure"), img = new Image(), cap = document.createElement("figcaption");
      img.loading = "lazy"; img.src = w.image; img.alt = w.title || "Design";
      cap.textContent = w.title || "";
      fig.tabIndex = 0;
      fig.onclick = () => openAt(idx);
      fig.onkeydown = e => { if (e.key === "Enter") openAt(idx); };
      fig.append(img, cap);
      wall.append(fig);
    });
    shown = Math.min(shown + STEP, items.length);
    more.hidden = shown >= items.length;
    more.textContent = "Show more (" + (items.length - shown) + " left)";
  };
  more.onclick = show;
  show();

  document.querySelector("#works").after(sec);
  document.querySelectorAll('a[href="#works"]').forEach(a => a.href = "#designs");
});
