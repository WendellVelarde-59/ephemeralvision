document.getElementById("year").textContent = new Date().getFullYear();

const box = document.createElement("dialog");
box.className = "viewer";
box.innerHTML = '<img alt="Enlarged work">';
document.body.append(box);
box.addEventListener("click", () => box.close());

document.querySelectorAll(".work img").forEach(img => {
  img.tabIndex = 0;
  const open = () => { box.firstChild.src = img.src; box.showModal(); };
  img.addEventListener("click", open);
  img.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
});

const ticker = document.createElement("div");
ticker.className = "ticker";
ticker.innerHTML = "<span>" + "Total anarchy and unbridled chaos &#10013; Now booking &#10013; ".repeat(12) + "</span>";
document.querySelector("header").after(ticker);

const items = [["Logo design",300],["Poster or invitation",150],["Social media post",150],["One-page website",1500],["Small business website",5000]];
const faq = [["How do I order?","Message us on Facebook with your details."],["How do I pay?","50% down payment via GCash, balance before final files."],["How long does it take?","Simple layouts: about 24 hours. Websites: we confirm the date before starting."]];

document.querySelector("#contact").insertAdjacentHTML("beforebegin",
  '<section id="quote"><h2>Quote</h2>' +
  items.map(([n,p]) => `<label class="pick"><input type="checkbox" data-name="${n}" value="${p}"> ${n} <b>from \u20b1${p}</b></label>`).join("") +
  '<p id="total">Estimate: \u20b10</p><button id="send">Copy and message us</button></section>' +
  '<section id="faq"><h2>FAQ</h2>' + faq.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("") + '</section>');

const picked = () => [...document.querySelectorAll(".pick input:checked")];
const sum = () => picked().reduce((t,i) => t + Number(i.value), 0);
document.querySelector("#quote").addEventListener("change", () => total.textContent = "Estimate: from \u20b1" + sum());
send.addEventListener("click", () => {
  if (!picked().length) return total.textContent = "Pick at least one service.";
  const msg = "Hi! I'm interested in: " + picked().map(i => i.dataset.name).join(", ") + ". Estimate from \u20b1" + sum() + ".";
  navigator.clipboard.writeText(msg).then(() => total.textContent = "Copied. Paste it in your message.", () => total.textContent = msg);
  window.open("https://www.facebook.com/profile.php?id=100094870407406", "_blank");
});

document.body.insertAdjacentHTML("beforeend", '<a href="#" class="top" aria-label="Back to top">&uarr;</a>');
