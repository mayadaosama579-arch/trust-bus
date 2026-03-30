// ================= SEARCH FILTER =================
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    const type = document.getElementById("busType").value.toLowerCase();
    const cards = document.querySelectorAll(".bus-card");

    cards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();

        if (type === "" || title.includes(type)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});




document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("navMenu");
    menuBtn.addEventListener("click", () => nav.classList.toggle("active"));

    const darkBtn = document.getElementById("darkBtn");
    darkBtn.addEventListener("click", ()=>{
        document.body.classList.toggle("dark");
        localStorage.setItem("mode", document.body.classList.contains("dark") ? "dark":"light");
    });
    if(localStorage.getItem("mode")==="dark") document.body.classList.add("dark");

    const langBtn = document.getElementById("langBtn");
    let isArabic = false;
    langBtn.addEventListener("click", ()=>{
        isArabic = !isArabic;
        if(isArabic){
            document.body.style.direction="rtl";
            langBtn.innerText="EN";
            document.querySelector(".section-title").innerText="الباصات المتاحة";
            document.querySelectorAll(".bus-card h3")[0].innerText="باص فاخر";
            document.querySelectorAll(".bus-card h3")[1].innerText="ميني باص";
            document.querySelectorAll(".bus-card h3")[2].innerText="باص VIP";
        } else {
            document.body.style.direction="ltr";
            langBtn.innerText="AR";
            document.querySelector(".section-title").innerText="Available Buses";
            document.querySelectorAll(".bus-card h3")[0].innerText="Luxury Bus";
            document.querySelectorAll(".bus-card h3")[1].innerText="Mini Bus";
            document.querySelectorAll(".bus-card h3")[2].innerText="VIP Bus";
        }
    });

    // Modal
    const detailsBtns=document.querySelectorAll(".details-btn");
    const modal=document.getElementById("busModal");
    const modalTitle=document.getElementById("modalTitle");
    const modalDetails=document.getElementById("modalDetails");
    const modalPrice=document.getElementById("modalPrice");
    const closeBtn=document.querySelector(".close-btn");

    const busesData=[
        {title:"Luxury Bus",details:"Seats: 40 | AC | Wi-Fi",price:"$25"},
        {title:"Mini Bus",details:"Seats: 20 | AC",price:"$15"},
        {title:"VIP Bus",details:"Seats: 50 | AC | Wi-Fi | Snacks",price:"$40"}
    ];

    detailsBtns.forEach((btn,i)=>{
        btn.addEventListener("click", ()=>{
            modal.style.display="block";
            modalTitle.innerText=busesData[i].title;
            modalDetails.innerText=busesData[i].details;
            modalPrice.innerText="Price: "+busesData[i].price;
        });
    });

    closeBtn.addEventListener("click", ()=> modal.style.display="none");
    window.addEventListener("click",(e)=>{if(e.target==modal) modal.style.display="none"});
});