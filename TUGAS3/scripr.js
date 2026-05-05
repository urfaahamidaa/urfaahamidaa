//FITUR DARK/LIGHT MODE 
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Cek LocalStorage
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");

  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// FITUR ANIMATION NGETIK  
const textElement = document.getElementById("typing");
const name = "Urfa Huurun Hamida";
let index = 0;

function typeWriter() {
  if (index < name.length) {
    textElement.innerHTML += name.charAt(index);
    index++;
    setTimeout(typeWriter, 150);
  }
}
typeWriter();

// FITUR VALIDASI FORM
const contactForm = document.getElementById("contactForm");
const statusMsg = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const pesan = document.getElementById("pesan").value;

  if (!nama || !email || !pesan) {
    statusMsg.style.color = "red";
    statusMsg.textContent = "Tolong isi semua field ya wok!";
    return;
  }

  if (!email.includes("@")) {
    statusMsg.style.color = "red";
    statusMsg.textContent = "Format email salah wok!";
    return;
  }

  statusMsg.style.color = "green";
  statusMsg.textContent = "Pesan berhasil dikirim!";
  contactForm.reset();
});
