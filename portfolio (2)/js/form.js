// Simple contact form submit via Formspree (replace YOUR_FORM_ID)
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        alert("Message sent. Thanks!");
        form.reset();
      } else {
        alert("Could not send message. Please try again later.");
      }
    } catch {
      alert("Network error. Please try again.");
    }
  });
}
