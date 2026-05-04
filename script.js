// Get the modals
var contactModal = document.getElementById("contactModal");
var telegramModal = document.getElementById("telegramModal");

// Function to open the contact modal
function openModal(itemName, price) {
    document.getElementById("modalTitle").textContent = "Contact for " + itemName;
    document.getElementById("modalPrice").textContent = "Price: " + price;
    contactModal.style.display = "block";
}

// Function to close the contact modal
function closeModal() {
    contactModal.style.display = "none";
}

// Function to open the telegram modal
function openTelegramModal() {
    telegramModal.style.display = "block";
}

// Function to close the telegram modal
function closeTelegramModal() {
    telegramModal.style.display = "none";
}

// Close the modals when clicking outside of them
window.onclick = function(event) {
    if (event.target == contactModal) {
        contactModal.style.display = "none";
    }
    if (event.target == telegramModal) {
        telegramModal.style.display = "none";
    }
}