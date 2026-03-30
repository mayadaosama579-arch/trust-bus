// ===== MENU =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navMenu");

if (menuBtn) {
    menuBtn.onclick = () => {
        nav.classList.toggle("active");
    };
}

// ===== DARK MODE =====
const darkBtn = document.getElementById("darkBtn");

// تحميل الحالة المحفوظة
if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

// زر التبديل
darkBtn.onclick = () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "on");
    } else {
        localStorage.setItem("darkMode", "off");
    }
};

// ===== LANGUAGE =====
const langBtn = document.getElementById("langBtn");

let isArabic = false;

langBtn.onclick = () => {
    isArabic = !isArabic;

    if (isArabic) {
        document.documentElement.dir = "rtl";

        // النصوص
        document.getElementById("title").innerText = "تابعنا";
        document.getElementById("desc").innerText = "خليك على تواصل معانا";

        langBtn.innerText = "AR";

    } else {
        document.documentElement.dir = "ltr";

        document.getElementById("title").innerText = "Stay Connected With Us";
        document.getElementById("desc").innerText = "Follow us and never miss updates";

        langBtn.innerText = "EN";
    }
};

// ===== COUNTER =====
const counters = document.querySelectorAll(".followers");

counters.forEach(counter => {
    let target = +counter.innerText.replace("+", "");
    let count = 0;

    let update = () => {
        let increment = target / 100;

        if (count < target) {
            count += increment;
            counter.innerText = Math.floor(count) + "+";
            setTimeout(update, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    update();
});