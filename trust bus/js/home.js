document.addEventListener("DOMContentLoaded", () => {

    // ================= MENU =================
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("navMenu");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    // ================= DARK MODE =================
    const darkBtn = document.getElementById("darkBtn");

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }

    if (darkBtn) {
        darkBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");

            localStorage.setItem(
                "theme",
                document.body.classList.contains("dark") ? "dark" : "light"
            );
        });
    }

    // ================= HEADER SCROLL =================
    window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        header.classList.toggle("scrolled", window.scrollY > 50);
    });

    // ================= ELEMENTS =================
    const elements = {
        title: document.getElementById("title"),
        desc: document.getElementById("desc"),
        explore: document.getElementById("explore"),
        from: document.getElementById("from"),
        to: document.getElementById("to"),
        search: document.getElementById("search"),

        popular: document.getElementById("popularTitle"),
        why: document.getElementById("whyTitle"),
        test: document.getElementById("testTitle"),
        cta: document.getElementById("ctaTitle")
    };

    // ================= LANGUAGE =================
    const langBtn = document.getElementById("langBtn");

    function setArabic() {
        if (elements.title) elements.title.innerText = "احجز رحلتك بسهولة";
        if (elements.desc) elements.desc.innerText = "حجز ميكروباص سريع وآمن ومريح";
        if (elements.explore) elements.explore.innerText = "استكشف الآن";

        if (elements.from) elements.from.placeholder = "من";
        if (elements.to) elements.to.placeholder = "إلى";
        if (elements.search) elements.search.innerText = "بحث";

        if (elements.popular) elements.popular.innerText = "الرحلات الشائعة";
        if (elements.why) elements.why.innerText = "لماذا تختارنا؟";
        if (elements.test) elements.test.innerText = "آراء العملاء";
        if (elements.cta) elements.cta.innerText = "جاهز للسفر؟";

        document.body.dir = "rtl";
        langBtn.innerText = "EN";
        localStorage.setItem("lang", "ar");
    }

    function setEnglish() {
        if (elements.title) elements.title.innerText = "Book Your Ride Easily";
        if (elements.desc) elements.desc.innerText = "Fast, Safe, and Comfortable Microbus Booking";
        if (elements.explore) elements.explore.innerText = "Explore Now";

        if (elements.from) elements.from.placeholder = "From";
        if (elements.to) elements.to.placeholder = "To";
        if (elements.search) elements.search.innerText = "Search";

        if (elements.popular) elements.popular.innerText = "Popular Trips";
        if (elements.why) elements.why.innerText = "Why Choose Us?";
        if (elements.test) elements.test.innerText = "What Our Clients Say";
        if (elements.cta) elements.cta.innerText = "Ready to Travel?";

        document.body.dir = "ltr";
        langBtn.innerText = "AR";
        localStorage.setItem("lang", "en");
    }

    if (langBtn) {
        langBtn.addEventListener("click", () => {
            if (langBtn.innerText === "AR") {
                setArabic();
            } else {
                setEnglish();
            }
        });
    }

    // تحميل اللغة
    if (localStorage.getItem("lang") === "ar") {
        setArabic();
    } else {
        setEnglish();
    }

    // ================= SEARCH =================
    const searchBtn = document.getElementById("search");

    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            const from = elements.from.value.trim();
            const to = elements.to.value.trim();

            if (!from || !to) {
                showToast("⚠️ Please enter From and To");
                return;
            }

            showToast(`🚍 Searching from ${from} → ${to}`);
        });
    }

    // ================= EXPLORE =================
    const exploreBtn = document.getElementById("explore");

    if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
            document.querySelector(".popular").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }

    // ================= NAV ACTIVE =================
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", () => {
            links.forEach(l => l.classList.remove("active-link"));
            link.classList.add("active-link");

            nav.classList.remove("active"); // يقفل المينيو في الموبايل
        });
    });

    // ================= TOAST (بدل alert 👑) =================
    function showToast(message) {
        const toast = document.createElement("div");
        toast.innerText = message;

        toast.style.position = "fixed";
        toast.style.bottom = "20px";
        toast.style.left = "50%";
        toast.style.transform = "translateX(-50%)";
        toast.style.background = "#333";
        toast.style.color = "#fff";
        toast.style.padding = "12px 20px";
        toast.style.borderRadius = "10px";
        toast.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
        toast.style.zIndex = "9999";

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

});