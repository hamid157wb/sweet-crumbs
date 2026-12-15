// SWEET CRUMBS - WEBSITE JAVASCRIPT

// Customer ka WhatsApp number
const WHATSAPP_NUMBER = "923027482183";

// 1 se 4 pound tak cake prices
const CAKE_PRICES = {
    1: 600,
    2: 1200,
    3: 1800,
    4: 2400
};

// Selected size ke mutabiq price update karna
function updateCakePrice(sizeSelectId, priceElementId) {
    const size = document.getElementById(sizeSelectId).value;
    const price = CAKE_PRICES[size];
    document.getElementById(priceElementId).textContent =
        "Rs. " + price.toLocaleString("en-PK");
}

// WhatsApp par message bhejna
function sendWhatsApp(message) {
    if (WHATSAPP_NUMBER.includes("X")) {
        alert("Please add the cake shop WhatsApp number in script.js first!");
        return;
    }

    const url = "https://wa.me/" + WHATSAPP_NUMBER +
                "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
}

// Cake order button: cake name, size aur price WhatsApp par bhejna
function orderCake(cakeName, sizeSelectId) {
    const size = document.getElementById(sizeSelectId).value;
    const price = CAKE_PRICES[size];

    const message =
        "Assalam-o-Alaikum! I want to order:\n" +
        "Cake: " + cakeName + "\n" +
        "Size: " + size + " Pound\n" +
        "Price: Rs. " + price.toLocaleString("en-PK") +
        "\nPlease confirm my order.";

    sendWhatsApp(message);
}

// Contact button
function contactWhatsApp() {
    const message =
        "Assalam-o-Alaikum! I want to know more about your homemade cakes.";
    sendWhatsApp(message);
}

// Page load par tamam cake prices set karna
document.addEventListener("DOMContentLoaded", function() {
    updateCakePrice("chocolateSize", "chocolatePrice");
    updateCakePrice("strawberrySize", "strawberryPrice");
    updateCakePrice("birthdaySize", "birthdayPrice");
});
