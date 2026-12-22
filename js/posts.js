fetch("data/works.json", { cache: "no-store" }).then(r => r.json()).then(({ works }) => {
  if (!works.length) return;
  const items = works.slice().reverse();
  const grid = document.querySelector("#works .grid");
  document.querySelector(".filters")?.remove();
  grid.textContent = "";
  let cur = 0;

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

  items.forEach((w, i) => {
    const frame = document.createElement("div"), img = new Image(), cap = document.createElement("span");
    frame.className = "work";
    frame.tabIndex = 0;
    img.loading = "lazy"; img.src = w.image; img.alt = w.title || "Design";
    cap.className = "cap"; cap.textContent = w.title || "";
    frame.append(img, cap);
    frame.onclick = () => openAt(i);
    frame.onkeydown = e => { if (e.key === "Enter") openAt(i); };
    grid.append(frame);
  });
});
