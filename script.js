const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// auto close ketika menu diklik
document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});
// JAM
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();

    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');

    clock.textContent = `${h}:${m}`;
}

updateClock();
setInterval(updateClock, 1000);

// SHRINK PROFILE PAS SCROLL
const heroProfile = document.querySelector(".hero-profile");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        heroProfile.classList.add("shrink");
    } else {
        heroProfile.classList.remove("shrink");
    }
});
function updateClock() {
    const clock = document.getElementById("clock");
    const dateEl = document.getElementById("date");

    const now = new Date();

    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    const hari = now.toLocaleDateString("id-ID", { weekday: "long" });
    const tanggal = now.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    clock.textContent = `${h}:${m}:${s}`;
    dateEl.textContent = `${hari}, ${tanggal} WIB`;
}

updateClock();
setInterval(updateClock, 1000);
