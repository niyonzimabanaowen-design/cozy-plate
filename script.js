document.addEventListener("DOMContentLoaded", () => {

  /* TIMESTAMP */
  document.getElementById("timestamp").textContent =
    "Last updated: " + new Date().toLocaleString();

  /* INSPIRATIONAL BUTTON */
  const messages = [
    "Great design is invisible — but unforgettable.",
    "Every interaction should feel natural and smooth.",
    "Small improvements create professional results.",
    "Elegance = simplicity + clarity + purpose."
  ];

  document.getElementById("insp-btn").onclick = () => {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("insp-text").textContent = msg;
  };

  /* THEME TOGGLE */
  const themeToggle = document.getElementById("theme-toggle");
  let dark = false;

  function applyTheme() {
    if (dark) {
      document.body.style.background = "#0f0f12";
      document.documentElement.style.setProperty("--card", "#1c1f24");
      document.documentElement.style.setProperty("--text", "#e7edf5");
      document.documentElement.style.setProperty("--muted", "#9ba4b2");
      themeToggle.textContent = "Light Mode";
    } else {
      document.body.style.background = "";
      document.documentElement.style.setProperty("--card", "#ffffff");
      document.documentElement.style.setProperty("--text", "#1a1a1a");
      document.documentElement.style.setProperty("--muted", "#808080");
      themeToggle.textContent = "Dark Mode";
    }
  }

  themeToggle.onclick = () => {
    dark = !dark;
    applyTheme();
  };

  /* CONTACT FORM */
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.onsubmit = (e) => {
    e.preventDefault();
    feedback.textContent = "";

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.textContent = "All fields are required.";
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      feedback.textContent = "Please enter a valid email.";
      return;
    }

    if (message.length < 10) {
      feedback.textContent = "Message must be at least 10 characters.";
      return;
    }

    feedback.style.color = "#0f6e3a";
    feedback.textContent = "Message sent successfully!";
    form.reset();

    setTimeout(() => (feedback.style.color = "#8a1b00"), 2500);
  };

  document.getElementById("reset-btn").onclick = () => {
    form.reset();
    feedback.textContent = "";
  };

  /* SLIDER */
  const imgs = [
    "https://via.placeholder.com/600x350?text=Cozy+Plate+1",
    "https://via.placeholder.com/600x350?text=Cozy+Plate+2",
    "https://via.placeholder.com/600x350?text=Cozy+Plate+3"
  ];

  let idx = 0;
  const sliderImg = document.getElementById("slider-img");

  function showImg() {
    sliderImg.src = imgs[idx];
  }

  setInterval(() => {
    idx = (idx + 1) % imgs.length;
    showImg();
  }, 4000);

  document.getElementById("next").onclick = () => {
    idx = (idx + 1) % imgs.length;
    showImg();
  };

  document.getElementById("prev").onclick = () => {
    idx = (idx - 1 + imgs.length) % imgs.length;
    showImg();
  };

  /* TIP CALCULATOR */
  document.getElementById("calc").onclick = () => {
    const bill = parseFloat(document.getElementById("bill").value);
    const tip = parseFloat(document.getElementById("tip").value);

    if (!bill || bill <= 0) {
      document.getElementById("tip-result").textContent =
        "Enter a valid bill amount.";
      return;
    }

    const t = ((bill * tip) / 100).toFixed(2);
    document.getElementById("tip-result").textContent = `Tip: RWF ${t}`;
  };

  /* TOGGLE EXTRA INFO */
  document.getElementById("toggle-info").onclick = () => {
    const box = document.getElementById("extra-info");
    const visible = box.classList.toggle("hidden");
    event.target.textContent = visible ? "Show More" : "Hide More";
  };

});
