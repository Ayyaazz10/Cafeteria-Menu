const menuItems = [
    {
        name: "Chicken Biryani",
        description: "Aromatic basmati rice with tender chicken & spices.",
        price: "₹120"
    },
    {
        name: "Paneer Butter Masala",
        description: "Soft paneer cubes in creamy tomato gravy.",
        price: "₹100"
    },
    {
        name: "Veg Fried Rice",
        description: "Stir-fried rice with fresh vegetables & sauces.",
        price: "₹80"
    },
    {
        name: "Cold Coffee",
        description: "Refreshing iced coffee with milk & sugar.",
        price: "₹50"
    },
    {
        name: "Masala Dosa",
        description: "Crispy dosa with spiced potato filling & chutneys.",
        price: "₹70"
    },
    {
        name: "Veg Sandwich",
        description: "Toasted bread with fresh veggies & sauces.",
        price: "₹60"
    },
    {
        name: "Chicken Roll",
        description: "Stuffed chicken wrap with tangy sauces.",
        price: "₹90"
    },
    {
        name: "Pav Bhaji",
        description: "Buttery buns served with spicy mashed vegetables.",
        price: "₹80"
    },
    {
        name: "Idli Sambar",
        description: "Steamed rice cakes served with sambar & chutney.",
        price: "₹50"
    },
    {
        name: "Egg Curry",
        description: "Boiled eggs in rich spicy gravy.",
        price: "₹90"
    },
    {
        name: "Aloo Paratha",
        description: "Stuffed wheat bread with spiced potatoes & butter.",
        price: "₹60"
    },
    {
        name: "Gobi Manchurian",
        description: "Crispy cauliflower tossed in Indo-Chinese sauce.",
        price: "₹100"
    },
    {
        name: "Fruit Salad",
        description: "Fresh seasonal fruits with honey dressing.",
        price: "₹70"
    },
    {
        name: "Tea",
        description: "Hot tea.",
        price: "₹30"
    },
    {
        name: "ice cream",
        description: "Soft milk dumplings in sugar syrup.",
        price: "₹40"
    }
];

// Display menu
const container = document.getElementById("menu-container");
menuItems.forEach(item => {
    container.innerHTML += `
        <div class="menu-item">
            <h2>${item.name}</h2>
            <p>${item.description}</p>
            <span>${item.price}</span>
        </div>
    `;
});