// SWEET CRUMBS - WEBSITE JAVASCRIPT

// Customer ka WhatsApp number
const WHATSAPP_NUMBER = "923027482183";

// Har cake flavour ki 1 se 4 pound tak alag prices
const CAKE_PRICES = {
    vanilla: {
        1: 500,
        2: 1000,
        3: 1500,
        4: 2000
    },
    chocolate: {
        1: 550,
        2: 1200,
        3: 1800,
        4: 2100
    },
    strawberry: {
        1: 650,
        2: 1800,
        3: 2000,
        4: 2300
    },
    birthday: {
        1: 600,
        2: 1200,
        3: 1800,
        4: 2400
    }
};

// Selected size aur cake flavour ke mutabiq price update karna
function updateCakePrice(flavour, sizeSelectId, priceElementId) {
    const size = document.getElementById(sizeSelectId).value;
    const price = CAKE_PRICES[flavour][size];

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

// Cake order button: cake name, size aur us cake ki sahi price WhatsApp par bhejna
function orderCake(cakeName, flavour, sizeSelectId) {
    const size = document.getElementById(sizeSelectId).value;
    const price = CAKE_PRICES[flavour][size];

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
    updateCakePrice("vanilla", "vanillaSize", "vanillaPrice");
    updateCakePrice("chocolate", "chocolateSize", "chocolatePrice");
    updateCakePrice("strawberry", "strawberrySize", "strawberryPrice");
    updateCakePrice("birthday", "birthdaySize", "birthdayPrice");
});
