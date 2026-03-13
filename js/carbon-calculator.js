/**
 * Eco Bloom – Carbon Footprint Calculator JavaScript
 * Handles calculation of CO₂ emissions based on user inputs,
 * displays result and tree offset message.
 */

console.log("🌱 Eco Bloom Carbon Calculator loaded – measure your impact!");

/**
 * Calculates estimated annual CO₂ footprint from electricity,
 * natural gas, car mileage, and flights. Updates result box
 * with total kg CO₂ and number of trees needed to offset.
 */
function calculateCarbon() {
  // Get input values, default to 0 if empty or invalid
  const electricity = parseFloat(document.getElementById('electricity')?.value) || 0;
  const gas = parseFloat(document.getElementById('gas')?.value) || 0;
  const car = parseFloat(document.getElementById('car')?.value) || 0;
  const flights = parseFloat(document.getElementById('flights')?.value) || 0;

  // Emission factors (simplified, in kg CO₂ per unit)
  const ELECTRICITY_FACTOR = 0.233; // per kWh
  const GAS_FACTOR = 5.3;           // per therm
  const CAR_FACTOR = 0.404;         // per mile
  const FLIGHT_FACTOR = 200;        // per short-haul flight

  // Annual calculations (monthly * 12, weekly * 52)
  const electricityAnnual = electricity * 12 * ELECTRICITY_FACTOR;
  const gasAnnual = gas * 12 * GAS_FACTOR;
  const carAnnual = car * 52 * CAR_FACTOR;
  const flightsAnnual = flights * FLIGHT_FACTOR;

  const totalCO2 = Math.round(electricityAnnual + gasAnnual + carAnnual + flightsAnnual);

  // Get result elements
  const resultBox = document.getElementById('resultBox');
  const co2Span = document.getElementById('co2Value');
  const treeSpan = document.getElementById('treeMessage');

  if (resultBox && co2Span && treeSpan) {
    // Update CO₂ value
    co2Span.textContent = totalCO2.toLocaleString();

    // Special offset tip: one tree absorbs ~20 kg CO₂ per year (average)
    const treesNeeded = Math.ceil(totalCO2 / 20);
    treeSpan.textContent = `You would need ${treesNeeded} tree${treesNeeded !== 1 ? 's' : ''} to absorb this CO₂ annually.`;

    // Show the result box
    resultBox.style.display = 'block';
  }
}

// Optional: run calculation when page loads to show initial result (if any inputs pre‑filled)
document.addEventListener('DOMContentLoaded', function() {
  // Ensure result box is hidden if not yet calculated (or if inputs empty)
  const resultBox = document.getElementById('resultBox');
  if (resultBox) {
    // Optionally hide initially; but we might want to show default calculation
    // Here we call calculateCarbon once to display a default value
    calculateCarbon();
  }

  // Attach event listeners to inputs for real‑time calculation? (optional)
  // For now, calculation is triggered only by button click.
  // If you want real‑time, uncomment the following lines:
  /*
  const inputs = ['electricity', 'gas', 'car', 'flights'];
  inputs.forEach(id => {
    document.getElementById(id)?.addEventListener('input', calculateCarbon);
  });
  */
});