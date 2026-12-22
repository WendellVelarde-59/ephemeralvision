fetch("data/works.json", { cache: "no-store" }).then(r => r.json()).then(({ works }) => {
  if (!works.length) return;
  const section = document.createElement("section");
  section.innerHTML = '<h2>New designs</h2><div class="posts"></div>';
  works.slice().reverse().forEach(w => {
    const fig = document.createElement("figure"), img = new Image(), cap = document.createElement("figcaption");
    img.src = w.image; img.alt = cap.textContent = w.title || "Design";
    img.loading = "lazy"; img.style.cssText = "width:100%;aspect-ratio:4/5;object-fit:cover;cursor:zoom-in"; img.onclick = () => open(w.image, "_blank");
    fig.append(img, cap);
    section.lastChild.append(fig);
  });
  section.lastChild.style.cssText = "display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,320px))";
  document.querySelector("#works").after(section);
});

