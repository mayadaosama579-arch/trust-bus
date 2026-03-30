// MENU
menuBtn.onclick = () => navMenu.classList.toggle("active");

// DARK MODE
darkBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

// BOOKING
const form = document.getElementById("bookingForm");
const msg = document.getElementById("successMsg");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    msg.innerText = "✅ Booking Confirmed Successfully!";
    msg.style.color = "green";

    form.reset();
});

// LANGUAGE
let isAr = false;

langBtn.onclick = () => {
    isAr = !isAr;
    document.body.style.direction = isAr ? "rtl" : "ltr";
    langBtn.innerText = isAr ? "EN" : "AR";

    if (isAr) {
        document.querySelector("h1").innerText = "احجز رحلتك";
        document.querySelector("button").innerText = "تأكيد الحجز";
    } else {
        document.querySelector("h1").innerText = "Book Your Trip 🚍";
        document.querySelector("button").innerText = "Confirm Booking";
    }
};