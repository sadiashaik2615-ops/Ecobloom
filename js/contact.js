/**
 * Eco Bloom – Contact Page JavaScript
 * Handles contact form submission with validation and user feedback.
 * Ensures the form works smoothly and provides a friendly experience.
 */

console.log("🌿 Eco Bloom Contact – we're here to help!");

// Wait for the DOM to be fully loaded before attaching events
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  
  // If the form doesn't exist on this page, do nothing
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();  // Prevent actual page reload

    // Get form field values and trim whitespace
    const name = document.getElementById('name')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const subject = document.getElementById('subject')?.value.trim() || '';
    const message = document.getElementById('message')?.value.trim() || '';

    // --- Validation ---
    if (!name) {
      alert('Please enter your name.');
      return;
    }

    if (!email) {
      alert('Please enter your email address.');
      return;
    }

    // Simple email format check
    if (!email.includes('@') || !email.includes('.')) {
      alert('Please enter a valid email address (e.g., name@example.com).');
      return;
    }

    if (!message) {
      alert('Please enter your message.');
      return;
    }

    // --- Success feedback ---
    alert(`Thank you for contacting Eco Bloom, ${name}! We'll get back to you within 24 hours. 🌱`);

    // Optional: log the submission (you could also send data to a server here)
    console.log('Contact form submitted:', { name, email, subject, message });

    // Reset the form fields
    contactForm.reset();
  });
});