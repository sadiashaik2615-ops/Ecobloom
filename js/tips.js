/**
 * Eco Bloom – Tips Page JavaScript
 * Handles "Show More Tips" toggle and initialisation.
 */

console.log("🌿 Eco Bloom Tips loaded – discover more ways to save energy!");

/**
 * Toggles visibility of hidden tips categories.
 * If the hidden container is visible, hides it and updates button text.
 * If hidden, shows it and updates button text.
 */
function showMoreTips() {
  const hiddenContainer = document.getElementById('hiddenCategories');
  const button = document.getElementById('showMoreBtn');

  if (!hiddenContainer || !button) return;

  if (hiddenContainer.style.display === 'grid') {
    // Hide extra categories
    hiddenContainer.style.display = 'none';
    button.innerHTML = '<i class="fas fa-plus-circle"></i> Show More Tips';
  } else {
    // Show extra categories
    hiddenContainer.style.display = 'grid';
    button.innerHTML = '<i class="fas fa-minus-circle"></i> Show Less Tips';
  }
}

// Ensure hidden categories are hidden when the page loads
document.addEventListener('DOMContentLoaded', function () {
  const hiddenContainer = document.getElementById('hiddenCategories');
  if (hiddenContainer) {
    hiddenContainer.style.display = 'none';   // start hidden
  }

  // Optional: attach any additional event listeners or animations
  console.log('Tips page ready – hidden categories are hidden.');
});

/**
 * (Optional) Dynamically add a new tip to a specific category.
 * Uncomment and adapt if you want a "Add Tip" feature.
 */
/*
function addTipToList(categoryId, tipText) {
  const list = document.querySelector(`#${categoryId} .tips-list`);
  if (list) {
    const newTip = document.createElement('li');
    newTip.innerHTML = `<i class="fas fa-check-circle"></i> ${tipText}`;
    list.appendChild(newTip);
  }
}
*/