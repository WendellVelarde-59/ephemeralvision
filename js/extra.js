(() => {
document.body.insertAdjacentHTML("beforeend", '<div class="progress"></div><div class="spot"></div><button class="mood">Mood</button>');
const bar = document.querySelector(".progress"), spot = document.querySelector(".spot");
addEventListener("scroll", () => bar.style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + "%");
addEventListener("pointermove", e => { spot.style.setProperty("--x", e.clientX + "px"); spot.style.setProperty("--y", e.clientY + "px"); });
document.querySelector(".mood").onclick = () => document.body.classList.toggle("blood");
const seen = new IntersectionObserver(list => list.forEach(s => { if (s.isIntersecting) s.target.classList.remove("hide"); }));
document.querySelectorAll("section").forEach(s => { s.classList.add("hide"); seen.observe(s); });
})();
