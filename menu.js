const menu = [
  { name: "შოთი", price: 1.5 },
  { name: "ლობიანი", price: 6 },
  { name: "ხაჭაპური", price: 6 },
  { name: "აჭარული", price: 9 }
];

const list = document.getElementById("menu");

for (const item of menu) {
  const li = document.createElement("li");
  li.textContent = item.name + ", " + item.price + " ლარი";
  list.append(li);
}
