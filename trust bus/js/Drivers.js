// MENU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navMenu");

menuBtn.onclick = () => nav.classList.toggle("active");

// DARK MODE
const darkBtn = document.getElementById("darkBtn");

darkBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

// SEARCH + FILTER
document.getElementById("searchBtn").onclick = () => {
    const name = document.getElementById("searchName").value.toLowerCase();
    const rating = document.getElementById("ratingFilter").value;
    const status = document.getElementById("statusFilter").value;

    document.querySelectorAll(".card").forEach(card => {
        const driver = card.querySelector("h3").innerText.toLowerCase();
        const cardRating = card.dataset.rating;
        const cardStatus = card.dataset.status;

        let show = true;

        if (name && !driver.includes(name)) show = false;
        if (rating && cardRating < rating) show = false;
        if (status && cardStatus !== status) show = false;

        card.style.display = show ? "block" : "none";
    });
};

// MODAL
const modal = document.getElementById("modal");

document.querySelectorAll(".details").forEach(btn => {
    btn.onclick = () => {
        const card = btn.parentElement;

        document.getElementById("name").innerText = card.querySelector("h3").innerText;
        document.getElementById("exp").innerText = card.querySelector("p").innerText;
        document.getElementById("rate").innerText = card.querySelector(".rating").innerText;
        document.getElementById("status").innerText = card.querySelector(".status").innerText;

        modal.style.display = "flex";
    };
});

document.querySelector(".close").onclick = () => modal.style.display = "none";

window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
};

// LANGUAGE
let isAr = false;
const langBtn = document.getElementById("langBtn");

langBtn.onclick = () => {
    isAr = !isAr;
    document.body.style.direction = isAr ? "rtl" : "ltr";
    langBtn.innerText = isAr ? "EN" : "AR";
};