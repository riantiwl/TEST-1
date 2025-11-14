// ====== NAVBAR STICKY ======
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 50);
});

// ====== NAVBAR ACTIVE LINK SAAT SCROLL ======
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 70;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// ====== SCROLL HALUS UNTUK NAVBAR ======
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ====== ANIMASI SCROLL REVEAL ======
const revealElements = document.querySelectorAll(".section, .timeline-item, .portofolio-item");

window.addEventListener("scroll", () => {
  for (let i = 0; i < revealElements.length; i++) {
    const windowHeight = window.innerHeight;
    const revealTop = revealElements[i].getBoundingClientRect().top;
    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      revealElements[i].classList.add("active");
    } else {
      revealElements[i].classList.remove("active");
    }
  }
});

// ====== VALIDASI FORM KONTAK ======
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = form.nama.value.trim();
    const email = form.email.value.trim();
    const pesan = form.pesan.value.trim();

    if (!nama || !email || !pesan) {
      alert("Harap isi semua kolom sebelum mengirim pesan.");
      return;
    }

    alert(`Terima kasih, ${nama}! Pesan kamu sudah terkirim.`);
    form.reset();
  });
}

// ====== TOMBOL SCROLL KE ATAS ======
const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = "⬆️";
scrollTopBtn.id = "scrollTopBtn";
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

