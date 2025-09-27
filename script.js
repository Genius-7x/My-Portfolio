// ==== Smooth Scroll ====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ==== Fade-in Animation ====
const fadeElements = document.querySelectorAll(".fade-in");

const appearOnScroll = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      appearOnScroll.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => {
  appearOnScroll.observe(el);
});

// ==== Toast Notification System ====
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  document.body.appendChild(toast);

  // Show animation
  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  // Hide after 4 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Add toast styles dynamically
const style = document.createElement("style");
style.innerHTML = `
.toast {
  position: fixed;
  bottom: 30px;
  right: -400px;
  background: rgba(0, 0, 0, 0.85);
  color: #fff;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  font-size: 0.95rem;
  box-shadow: 0 0 15px rgba(0, 255, 153, 0.6);
  border: 1px solid rgba(0,255,153,0.5);
  z-index: 9999;
  transition: right 0.4s ease, opacity 0.4s ease;
  opacity: 0;
}
.toast.show {
  right: 30px;
  opacity: 1;
}
.toast.success {
  border-left: 5px solid #00ff99;
}
.toast.error {
  border-left: 5px solid #ff5555;
  box-shadow: 0 0 15px rgba(255, 85, 85, 0.6);
}
`;
document.head.appendChild(style);

// ==== EmailJS + Formspree Integration ====
(function() {
  emailjs.init("4-YuCZp7XTJE8bXR4"); // ✅ Your EmailJS Public Key
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const form = this;

  // --- EmailJS First ---
  emailjs.sendForm("service_enhco18", "template_behnycn", form)
    .then(() => {
      showToast("✅ Message sent successfully", "success");
      form.reset();
    })
    .catch((err) => {
      console.warn("⚠️ EmailJS failed, trying Formspree...", err);

      // --- Formspree Fallback ---
      fetch("https://formspree.io/f/movkqwyp", {
        method: "POST",
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
      .then(response => {
        if (response.ok) {
          showToast("✅ Message sent successfully", "success");
          form.reset();
        } else {
          showToast("❌ Both EmailJS and Formspree failed.", "error");
        }
      })
      .catch(() => {
        showToast("❌ Network error. Please try again later.", "error");
      });
    });
});
