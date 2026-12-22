const colors = ["#eb658a", "#fff", "#904731", "#f6b044", "#ff91ab"];
function sprinkle(x, y, n, trail = false) {
  const s = document.createElement("i");
  s.style.cssText =
    "left:" +
    x +
    ";top:" +
    y +
    ";background:" +
    colors[n % 5] +
    ";rotate:" +
    n * 47 +
    "deg";
  if (trail) s.className = "trail";
  (trail ? document.body : $(".hero")).append(s);
  return s;
}
for (let n = 0; n < 26; n++)
  sprinkle(
    (n % 3 === 0 ? 3 + (n % 4) : n % 3 === 1 ? 93 + (n % 5) : 49 + (n % 6)) +
      "%",
    (n % 3 === 2 ? 78 + (n % 14) : 5 + ((n * 31) % 87)) + "%",
    n,
  );
let last = 0;
document.addEventListener("pointermove", (e) => {
  if (
    !motion.matches ||
    e.pointerType !== "mouse" ||
    performance.now() - last < 32 ||
    dialog.open
  )
    return;
  last = performance.now();
  const x = e.clientX / innerWidth - 0.5,
    y = e.clientY / innerHeight - 0.5;
  document
    .querySelectorAll(".hero i")
    .forEach(
      (s, i) =>
        (s.style.translate = x * (i + 10) + "px " + y * (i + 10) + "px"),
    );
  $(".stage").style.translate = x * 13 + "px " + y * 13 + "px";
  let s = sprinkle(e.clientX + "px", e.clientY + "px", Math.floor(last), true);
  s.animate(
    [
      { opacity: 0.9 },
      {
        translate: Math.random() * 45 - 22 + "px 42px",
        rotate: "270deg",
        opacity: 0,
      },
    ],
    { duration: 510 },
  ).onfinish = () => s.remove();
});
