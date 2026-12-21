(() => {
const $ = s => document.querySelector(s);
const add = (sel, pos, h) => $(sel).insertAdjacentHTML(pos, h);

// loading intro and availability badge
add("body", "beforeend", '<div class="loader">EV</div>');
add("header", "beforeend", '<p class="badge">&#9679; Accepting orders</p>');

// filters
const types = ["photo", "design", "web"];
const works = [...document.querySelectorAll(".work")];
works.forEach(w => { const n = w.textContent.match(/work(\d)/); if (n) w.dataset.type = types[(n[1] - 1) % 3]; });
add("#works .grid", "beforebegin", '<div class="filters">' + ["all", ...types].map(t => `<button data-f="${t}">${t}</button>`).join("") + '</div>');
$(".filters").onclick = e => { const f = e.target.dataset.f; if (f) works.forEach(w => w.hidden = f !== "all" && w.dataset.type !== f); };

// slideshow arrows
const view = $(".viewer");
view.insertAdjacentHTML("beforeend", '<button data-step="-1" aria-label="Previous">&lsaquo;</button><button data-step="1" aria-label="Next">&rsaquo;</button>');
view.querySelectorAll("button").forEach(b => b.onclick = e => {
  e.stopPropagation();
  const list = [...document.querySelectorAll(".work:not([hidden]) img")].map(i => i.src);
  const i = list.indexOf(view.firstChild.src);
  view.firstChild.src = list[(i + Number(b.dataset.step) + list.length) % list.length];
});

// before/after, process, testimonials
add("#services", "beforebegin", '<section id="compare"><h2>Before / After</h2><div class="ba"><img src="img/after.jpg" alt="After"><img src="img/before.jpg" alt="Before" class="before"></div><input type="range" value="50" aria-label="Compare before and after"></section>');
$("#compare input").oninput = e => $(".before").style.clipPath = `inset(0 ${100 - e.target.value}% 0 0)`;
$(".ba .before").onerror = () => $("#compare").hidden = true;
add("#about", "beforebegin", '<section id="process"><h2>Process</h2><ol><li>Message us your idea</li><li>Get a quote and pay 50%</li><li>Review the draft</li><li>Pay the balance and get your files</li></ol></section><section id="reviews"><h2>Reviews</h2><p>No reviews yet. Be our first client.</p></section>');

// mobile menu
add("nav", "afterbegin", '<button class="menu">Menu</button>');
$(".menu").onclick = () => $("nav").classList.toggle("open");
$("nav").addEventListener("click", e => { if (e.target.tagName === "A") $("nav").classList.remove("open"); });

// music, off by default, hidden without a file
const song = new Audio("audio/beat.mp3");
song.loop = true;
add("body", "beforeend", '<button class="music" hidden>Music: off</button>');
const btn = $(".music");
song.oncanplay = () => btn.hidden = false;
btn.onclick = () => { if (song.paused) { song.play(); btn.textContent = "Music: on"; } else { song.pause(); btn.textContent = "Music: off"; } };
})();
