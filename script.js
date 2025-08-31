// Simulated Data
const foodItems = [
  { name: "Tomatoes", status: "Good for 3 days" },
  { name: "Bananas", status: "Will spoil in 1 day" },
  { name: "Carrots", status: "Good for 5 days" }
];

const temperature = "4°C";

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("food-status");
  const temp = document.getElementById("temp-status");

  // Animate temperature display
  temp.textContent = `Fridge Temperature: ${temperature}`;
  temp.classList.add("fade-in");

  // Animate food items one by one with delay
  foodItems.forEach((item, index) => {
    setTimeout(() => {
      const li = document.createElement("li");
      li.textContent = `${item.name}: ${item.status}`;
      li.classList.add("slide-up");
      list.appendChild(li);
    }, index * 300); // delay between items
  });
});
