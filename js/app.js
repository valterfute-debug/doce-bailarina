const $ = (s) => document.querySelector(s),
  dialog = $("dialog"),
  motion = matchMedia("(prefers-reduced-motion:no-preference)");
let pos = 0,
  start,
  cart = {};
try {
  cart = JSON.parse(localStorage.dbCartV2 || "{}");
} catch {}
function show(n) {
  pos = (n + 4) % 4;
  const [file, title] = [
      ["assets/images/brigadeiro-rosa", "Brigadeiro"],
      products[0],
      products[2],
      products[5],
    ][pos],
    img = $(".frame img");
  img.className = pos ? "" : "choc";
  img.src = file + ".webp";
  img.alt = title;
  $("#caption").textContent = title;
  if (motion.matches)
    img.animate(
      [
        { opacity: 0.4, scale: 1.08 },
        { opacity: 1, scale: 1 },
      ],
      { duration: 420 },
    );
}
$("#next").onclick = () => show(pos + 1);
$("#prev").onclick = () => show(pos - 1);
$(".frame").ontouchstart = (e) => (start = e.touches[0].clientX);
$(".frame").ontouchend = (e) => {
  let d = start - e.changedTouches[0].clientX;
  if (Math.abs(d) > 45) show(pos + Math.sign(d));
};

function render(type) {
  document
    .querySelectorAll(".filters button")
    .forEach((b) => b.setAttribute("aria-pressed", b.textContent === type));
  $(".grid").innerHTML = [2, 0, 1, 3, 4, 5]
    .map((i) => {
      const [pic, title, desc, cat] = products[i];
      if (
        type !== "Todos" &&
        !(type === "Individuais" && i < 3) &&
        type !== cat
      )
        return "";
      const portion =
        i === 2
          ? "1 pote"
          : i === 5
            ? "Sob consulta"
            : i > 2
              ? "Para festas"
              : "1 unidade";
      return (
        '<article><div class=photo><img loading=lazy src="' +
        pic +
        '.webp" alt="' +
        title +
        '"><span>' +
        portion +
        "</span></div><h3>" +
        title +
        "</h3><p>" +
        desc +
        '</p><div class=buy><button data-id="' +
        i +
        '">' +
        (i === 5 ? "Consultar seleção" : "+ Adicionar") +
        '</button><a href="https://www.instagram.com/p/' +
        posts[i] +
        '/" target="_blank" rel="noopener">Ver no Instagram ↗</a></div></article>'
      );
    })
    .join("");
}
for (let name of ["Individuais", "Morangos", "Festas", "Todos"]) {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => render(name);
  $(".filters").append(b);
}
render("Individuais");
function update() {
  try {
    localStorage.dbCartV2 = JSON.stringify(cart);
  } catch {}
  $("#count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#items").innerHTML =
    Object.keys(cart)
      .map(
        (i) =>
          "<div class=row><strong>" +
          products[i][1] +
          "</strong>" +
          [-1, 1]
            .map(
              (d) =>
                '<button class=round data-i="' +
                i +
                '" data-d="' +
                d +
                '" aria-label="' +
                (d < 0 ? "Diminuir " : "Aumentar ") +
                products[i][1] +
                '">' +
                (d < 0 ? "−" : "+") +
                "</button>",
            )
            .join(
              '<input type=number min=1 max=9999 aria-label="Quantidade de ' +
                products[i][1] +
                '" data-num="' +
                i +
                '" value="' +
                cart[i] +
                '">',
            ) +
          "</div>",
      )
      .join("") ||
    "<p>Adicione doces da vitrine ou descreva sua encomenda abaixo.</p>";
}
update();

const val = (id) => $("#" + id).value;
function fields() {
  const custom = val("when") === "Outra data",
    delivery = val("mode") === "Consultar entrega";
  $("#datebox").hidden = !custom;
  $("#day").required = custom;
  $("#day").disabled = !custom;
  $("#area").hidden = !delivery;
  $("#district").required = delivery;
  $("#people").hidden = !["Festa ou evento", "Bolo personalizado"].includes(
    val("kind"),
  );
  $("#guests").disabled = $("#people").hidden;
  $("#copy").textContent = "Copiar mensagem";
  $("#manual").hidden = true;
}
$("form").oninput = fields;
function openBag() {
  fields();
  dialog.showModal();
  dialog.scrollTop = 0;
}
function party() {
  $("#kind").selectedIndex = 1;
  if (!$("#when").selectedIndex) $("#when").selectedIndex = 2;
}
function add(i) {
  cart[i] = Math.min(9999, (cart[i] || 0) + 1);
  if (i >= 3 && i <= 5) party();
  update();
  openBag();
}
$(".grid").onclick = (e) => {
  if (e.target.dataset.id != null) add(+e.target.dataset.id);
};
document
  .querySelectorAll("[data-add]")
  .forEach((b) => (b.onclick = () => add(+b.dataset.add)));
$("#items").oninput = (e) => {
  const i = e.target.dataset.num;
  if (i == null) return;
  cart[i] = Math.max(1, Math.min(9999, Math.floor(+e.target.value) || 1));
  $("#count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  try {
    localStorage.dbCartV2 = JSON.stringify(cart);
  } catch {}
  fields();
};
$("#items").onchange = (e) => {
  e.target.value = cart[e.target.dataset.num];
};
$("#items").onclick = (e) => {
  let { i, d } = e.target.dataset;
  if (d) {
    cart[i] = Math.min(9999, cart[i] + Number(d));
    if (!cart[i]) delete cart[i];
    update();
    fields();
    $('#items [data-i="' + i + '"][data-d="' + d + '"]')?.focus();
  }
};
$("#bag").onclick = openBag;
$("#eventBtn").onclick = () => {
  party();
  openBag();
};
$("#closeBtn").onclick = () => dialog.close();
const today = new Date();
$("#day").min = new Date(Date.now() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
function message() {
  return [
    "Olá, Doce Bailarina! Poderia confirmar o valor e a disponibilidade?",
    val("kind") +
      " • " +
      ($("#day").disabled
        ? val("when")
        : val("day").split("-").reverse().join("/")),
    ...Object.keys(cart).map((i) => cart[i] + " × " + products[i][1]),
    !$("#guests").disabled && val("guests") && "Convidados: " + val("guests"),
    val("mode") + ($("#area").hidden ? "" : " • " + val("district")),
    val("notes"),
  ]
    .filter(Boolean)
    .join("\n");
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  window.open(
    "https://wa.me/5512981068759?text=" + encodeURIComponent(message()),
    "_blank",
    "noopener",
  );
};
$("#copy").onclick = async () => {
  if (!$("form").reportValidity()) return;
  try {
    await navigator.clipboard.writeText(message());
    $("#copy").textContent = "Mensagem copiada!";
  } catch {
    const t = $("#manual");
    t.value = message();
    t.hidden = false;
    t.select();
  }
};
