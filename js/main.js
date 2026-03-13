/**
 * Eco Bloom – Main JavaScript
 * Handles all interactive features: toggles, calculator, forms, and UI enhancements.
 * Author: Eco Bloom Team
 */

console.log("🌿 Eco Bloom website loaded – Let's save energy for a better tomorrow!");

/* ==================== SHOW MORE TOGGLES ==================== */
// For Tips page (categories) and Renewable page (energy sources)

/**
 * Toggles visibility of hidden cards/categories.
 * @param {string} hiddenId - ID of the container with hidden elements
 * @param {string} btnId - ID of the button that triggers the toggle
 * @param {string} showText - Text to show when hidden (default "Show More")
 * @param {string} hideText - Text to show when visible (default "Show Less")
 */
function toggleHidden(hiddenId, btnId, showText = "Show More", hideText = "Show Less") {
  const hidden = document.getElementById(hiddenId);
  const btn = document.getElementById(btnId);
  if (!hidden || !btn) return;

  if (hidden.style.display === 'grid') {
    hidden.style.display = 'none';
    btn.innerHTML = `<i class="fas fa-plus-circle"></i> ${showText}`;
  } else {
    hidden.style.display = 'grid';
    btn.innerHTML = `<i class="fas fa-minus-circle"></i> ${hideText}`;
  }
}

// Specific functions for existing pages (kept for backward compatibility)
function showMoreTips() {
  toggleHidden('hiddenCategories', 'showMoreBtn', 'Show More Tips', 'Show Less Tips');
}

function toggleRenewables() {
  toggleHidden('hiddenCards', 'showMoreBtn', 'Show More Sources', 'Show Less Sources');
}

/* ==================== CARBON FOOTPRINT CALCULATOR ==================== */

/**
 * Calculates estimated annual CO₂ footprint based on user inputs.
 * Displays result and tree offset message.
 */
function calculateCarbon() {
  // Get input values
  const electricity = parseFloat(document.getElementById('electricity')?.value) || 0;
  const gas = parseFloat(document.getElementById('gas')?.value) || 0;
  const car = parseFloat(document.getElementById('car')?.value) || 0;
  const flights = parseFloat(document.getElementById('flights')?.value) || 0;

  // Emission factors (simplified, in kg CO₂ per unit)
  const ELECTRICITY_FACTOR = 0.233; // per kWh
  const GAS_FACTOR = 5.3;           // per therm
  const CAR_FACTOR = 0.404;         // per mile
  const FLIGHT_FACTOR = 200;        // per short-haul flight

  // Annual calculations
  const electricityAnnual = electricity * 12 * ELECTRICITY_FACTOR;
  const gasAnnual = gas * 12 * GAS_FACTOR;
  const carAnnual = car * 52 * CAR_FACTOR;
  const flightsAnnual = flights * FLIGHT_FACTOR;

  const totalCO2 = Math.round(electricityAnnual + gasAnnual + carAnnual + flightsAnnual);

  // Display result
  const resultBox = document.getElementById('resultBox');
  const co2Span = document.getElementById('co2Value');
  const treeSpan = document.getElementById('treeMessage');

  if (resultBox && co2Span && treeSpan) {
    co2Span.textContent = totalCO2.toLocaleString();

    // Special offset tip: one tree absorbs ~20 kg CO₂ per year
    const treesNeeded = Math.ceil(totalCO2 / 20);
    treeSpan.textContent = `You would need ${treesNeeded} tree${treesNeeded !== 1 ? 's' : ''} to absorb this CO₂ annually.`;

    resultBox.style.display = 'block';
  }
}

/* ==================== CONTACT FORM HANDLING ==================== */

/**
 * Handles contact form submission (prevents actual submit, shows success message).
 * @param {Event} event
 */
function handleContactSubmit(event) {
  event.preventDefault();
  alert('Thank you for contacting Eco Bloom! We’ll get back to you soon. 🌱');
  document.getElementById('contactForm')?.reset();
}

// Attach the handler if the form exists (for pages where form is present)
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  // Optional: initialize any default visible states (e.g., hide result box if empty)
  const resultBox = document.getElementById('resultBox');
  if (resultBox && !resultBox.querySelector('#co2Value')?.textContent) {
    resultBox.style.display = 'none';
  }
});

/* ==================== NEWSLETTER SIGNUP (FOOTER) ==================== */

/**
 * Handles newsletter subscription (demo version).
 * @param {Event} event
 */
function subscribeNewsletter(event) {
  event.preventDefault();
  const emailInput = document.querySelector('.newsletter-input input');
  if (emailInput && emailInput.value.includes('@')) {
    alert(`Thanks for subscribing with ${emailInput.value} – you'll hear from us soon!`);
    emailInput.value = '';
  } else {
    alert('Please enter a valid email address.');
  }
}

// Attach newsletter handler if the form exists
document.addEventListener('DOMContentLoaded', function() {
  const newsletterBtn = document.querySelector('.newsletter-input button');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', subscribeNewsletter);
  }
});

/* ==================== SMOOTH SCROLL FOR ANCHOR LINKS ==================== */

// Optional: smooth scroll for internal links (if any)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ==================== ADDITIONAL UTILITIES ==================== */

// If you have any "Show More" buttons that use the generic toggle,
// you can initialize them here – for example, if you want them to start hidden.
window.addEventListener('load', function() {
  // Ensure hidden containers start hidden (if they are not already)
  const hiddenCategories = document.getElementById('hiddenCategories');
  if (hiddenCategories) hiddenCategories.style.display = 'none';
  const hiddenCards = document.getElementById('hiddenCards');
  if (hiddenCards) hiddenCards.style.display = 'none';
});

