const menu = {
  breakfast: [
    "Pancakes - $5.99","Omelette - $6.99","French Toast - $6.50",
    "Bagel with Cream Cheese - $3.50","Breakfast Burrito - $7.99","Avocado Toast - $5.99",
    "Scrambled Eggs - $4.50","Cereal Bowl - $3.00","Breakfast Sandwich - $5.50","Smoothie Bowl - $6.99",
    "Waffles - $6.50","Granola Parfait - $4.99","Hash Browns - $2.99","Fruit Salad - $4.50",
    "Yogurt - $2.99","Breakfast Pizza - $7.99","Muffins - $2.50","Croissant - $3.00",
    "Sausage & Eggs - $6.99","Bacon & Eggs - $6.99"
  ],
  lunch: [
    "Burger - $8.99","Cheeseburger - $9.50","Veggie Burger - $8.50","Grilled Chicken Sandwich - $9.99",
    "BLT Sandwich - $7.99","Club Sandwich - $10.50","Caesar Salad - $7.50","Greek Salad - $7.50",
    "Tuna Sandwich - $8.50","Chicken Wrap - $9.99","Veggie Wrap - $8.50","Pasta Alfredo - $10.99",
    "Pasta Bolognese - $11.50","Mac & Cheese - $8.99","Fish & Chips - $12.50","Grilled Cheese - $6.99",
    "Tomato Soup - $5.50","Chicken Nuggets - $7.50","Steak Sandwich - $12.99","Pulled Pork Sandwich - $10.50"
  ],
  dinner: [
    "Steak - $14.99","Grilled Salmon - $13.99","Chicken Parmesan - $12.99","Shrimp Scampi - $14.50",
    "Lobster Tail - $25.99","Beef Stroganoff - $15.50","Roast Chicken - $13.50","Vegetable Stir Fry - $11.50",
    "Lamb Chops - $18.99","Fettuccine Alfredo - $12.50","Seafood Paella - $16.99","Ribeye Steak - $19.50",
    "Grilled Tuna - $14.50","Stuffed Peppers - $12.50","Chicken Curry - $13.99","Beef Tacos - $11.50",
    "Veggie Lasagna - $12.50","Pork Chops - $14.50","Mushroom Risotto - $13.50","Duck Breast - $18.50"
  ],
  drinks: [
    "Water - $1.00","Soda - $1.99","Iced Tea - $2.50","Lemonade - $2.50","Smoothie - $3.99","Milkshake - $4.50",
    "Coffee - $2.50","Latte - $3.50","Cappuccino - $3.50","Espresso - $2.00","Hot Chocolate - $3.00","Beer - $5.00",
    "Wine - $6.50","Cocktail - $8.50","Mojito - $7.50","Margarita - $7.99","Iced Coffee - $3.00",
    "Green Tea - $2.50","Herbal Tea - $2.50","Fruit Punch - $3.50"
  ]
};

const categoryColors = {
  breakfast: { bg: "#E9D787", color: "black" },  // Dijon Yellow
  lunch: { bg: "#BAE8AC", color: "black" },      // Pistachio Green
  dinner: { bg: "#9EF5FF", color: "black" },     // Icicle Teal
  drinks: { bg: "#F49995", color: "black" }      // Raspberry Cream Red
};

function showMenu(category) {
  const menuBox = document.getElementById("menu-items");
  menuBox.innerHTML = "";

  menu[category].forEach(item => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.textContent = item;
    div.style.backgroundColor = categoryColors[category].bg;
    div.style.color = categoryColors[category].color;
    menuBox.appendChild(div);
  });
}

// Event listeners
document.getElementById("breakfast").addEventListener("click", () => showMenu("breakfast"));
document.getElementById("lunch").addEventListener("click", () => showMenu("lunch"));
document.getElementById("dinner").addEventListener("click", () => showMenu("dinner"));
document.getElementById("drinks").addEventListener("click", () => showMenu("drinks"));
