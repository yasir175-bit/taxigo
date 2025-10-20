// Booking form confirmation (simple placeholder)
document.getElementById("bookingForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Your ride has been booked! You will receive details shortly.");
});

// Login alert placeholder
document.querySelector(".login-form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login successful! (fake)");
});

function closeTaxiPopup() {
  document.getElementById("taxiPopup").classList.add("hidden");
}

// Taxi Popup Interactions
const taxiIcons = document.querySelectorAll(".taxi-icon");
const taxiPopup = document.getElementById("taxiPopup");
const taxiInfo = document.getElementById("taxiInfo");
const bookBtn = document.querySelector(".book-btn");

taxiIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    taxiInfo.textContent = icon.getAttribute("data-info");
    taxiPopup.classList.remove("hidden");
  });
});

function closeTaxiPopup() {
  taxiPopup.classList.add("hidden");
}

bookBtn?.addEventListener("click", () => {
  alert("✅ Taxi booked instantly!");
  taxiPopup.classList.add("hidden");
});
