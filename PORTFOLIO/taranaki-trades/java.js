const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "Thanks! This demo form is not connected yet. Please call us instead.";
    contactForm.reset();
  });
}