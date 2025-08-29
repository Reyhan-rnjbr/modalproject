const btn = document.getElementById("btn");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");
const buttonClose = document.getElementById("button-close");

console.log(btn, overlay, modal, buttonClose);

btn.addEventListener("click", () => {
  console.log("hi");
  modal.classList.add("active");
  overlay.classList.add("active");
});

overlay.addEventListener("click", () => {
  modal.classList.remove("active");
  overlay.classList.remove("active");
});

buttonClose.addEventListener("click", () => {
  modal.classList.remove("active");
  overlay.classList.remove("active");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.remove("active");
    overlay.classList.remove("active");
  }
});
