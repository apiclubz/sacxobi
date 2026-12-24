const add = document.getElementById("add");
const total = document.getElementById("total");
let count = 0;

add.addEventListener("click", () => {
  count = count + 1;
  total.textContent = count + " შოთი, " + count * 1.5 + " ლარი";
});

const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
  count = 0;
  total.textContent = "შეკვეთა ცარიელია.";
});