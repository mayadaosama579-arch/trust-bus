// ====================== MOBILE MENU ======================
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// ====================== TABS ======================
const tabs = document.querySelectorAll(".tab");
const forms = document.querySelectorAll(".form");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const type = tab.getAttribute("data-type");
        forms.forEach(f => {
            if (f.id === type + "Form") {
                f.classList.add("active");
            } else {
                f.classList.remove("active");
            }
        });
    });
});

// ====================== DARK MODE ======================
const darkBtn = document.getElementById("darkBtn");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// ====================== LANGUAGE SWITCH ======================
const langBtn = document.getElementById("langBtn");
let isArabic = false;

langBtn.addEventListener("click", () => {
    isArabic = !isArabic;

    if (isArabic) {
        document.body.style.direction = "rtl";
        langBtn.innerText = "EN";

        // ترجمة نصوص الصفحة
        document.querySelector(".auth-info h1").innerText = "أهلا بك في TrustBus 🚍";
        document.querySelector(".auth-info p").innerText = "احجز رحلتك معنا";
        document.querySelector("#loginForm h2").innerText = "تسجيل الدخول";
        document.querySelector("#loginForm input[type='email']").placeholder = "البريد الإلكتروني";
        document.querySelector("#loginForm input[type='password']").placeholder = "كلمة المرور";
        document.querySelector("#loginForm button").innerText = "دخول";
        document.querySelector("#registerForm h2").innerText = "إنشاء حساب";
        document.querySelector("#registerForm input[type='text']").placeholder = "الاسم الكامل";
        document.querySelector("#registerForm input[type='email']").placeholder = "البريد الإلكتروني";
        document.querySelector("#registerForm input[type='password']").placeholder = "كلمة المرور";
        document.querySelector("#registerForm button").innerText = "تسجيل";
    } else {
        document.body.style.direction = "ltr";
        langBtn.innerText = "AR";

        // ترجعة للإنجليزي
        document.querySelector(".auth-info h1").innerText = "Welcome to TrustBus 🚍";
        document.querySelector(".auth-info p").innerText = "Book your trip with us";
        document.querySelector("#loginForm h2").innerText = "Sign In";
        document.querySelector("#loginForm input[type='email']").placeholder = "Email";
        document.querySelector("#loginForm input[type='password']").placeholder = "Password";
        document.querySelector("#loginForm button").innerText = "Login";
        document.querySelector("#registerForm h2").innerText = "Create Account";
        document.querySelector("#registerForm input[type='text']").placeholder = "Full Name";
        document.querySelector("#registerForm input[type='email']").placeholder = "Email";
        document.querySelector("#registerForm input[type='password']").placeholder = "Password";
        document.querySelector("#registerForm button").innerText = "Register";
    }
});