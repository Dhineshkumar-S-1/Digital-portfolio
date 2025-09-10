// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Simple contact form handler
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formStatus = document.getElementById("formStatus");

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in all fields.";
    formStatus.style.color = "red";
    return;
  }

  // Simulated send
  formStatus.textContent = "Sending...";
  formStatus.style.color = "black";

  setTimeout(() => {
    formStatus.textContent = "Message sent successfully!";
    formStatus.style.color = "green";
    document.getElementById("contactForm").reset();
  }, 1000);
});
