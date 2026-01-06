function showMenu(category) {
    let menuItems = "";

    if (category === "Breakfast") {
        menuItems = `
            <h3>Breakfast Menu</h3>
            <ul class="menu-list">
                <li>🥞 <span>Pancakes</span></li>
                <li>🍳 <span>Egg Sandwich</span></li>
                <li>🧀 <span>Omelette</span></li>
                <li>☕ <span>Coffee</span></li>
            </ul>
        `;
    } 
    else if (category === "Lunch") {
        menuItems = `
            <h3>Lunch Menu</h3>
            <ul class="menu-list">
                <li>🍔 <span>Chicken Burger</span></li>
                <li>🍚 <span>Fried Rice</span></li>
                <li>🍝 <span>Pasta</span></li>
                <li>🧋 <span>Iced Tea</span></li>
            </ul>
        `;
    } 
    else if (category === "Dinner") {
        menuItems = `
            <h3>Dinner Menu</h3>
            <ul class="menu-list">
                <li>🍗 <span>Grilled Chicken</span></li>
                <li>🥩 <span>Steak</span></li>
                <li>🦐 <span>Seafood Platter</span></li>
                <li>🍲 <span>Soup</span></li>
            </ul>
        `;
    } 
    else if (category === "Drinks") {
        menuItems = `
            <h3>Drinks Menu</h3>
            <ul class="menu-list">
                <li>🥤 <span>Soft Drinks</span></li>
                <li>🥛 <span>Milkshake</span></li>
                <li>🍹 <span>Fruit Juice</span></li>
                <li>💧 <span>Water</span></li>
            </ul>
        `;
    }

    document.getElementById("menu").innerHTML = menuItems;
}
