// script.js

function convertToLbs() {
  const weightKg = parseFloat(document.getElementById("weightKg").value);
  if (!isNaN(weightKg)) {
    document.getElementById("weight").value = (weightKg * 2.20462).toFixed(2);
  }
}
function calculate() {
  const weight = parseFloat(document.getElementById("weight").value);
  const activity = parseFloat(document.getElementById("activity").value);
  const goal = parseFloat(document.getElementById("goal").value);

  const maintenance = weight * activity;
  const targetCalories = maintenance + goal;

  const proteinGrams = weight;
  const fatGrams = weight * 0.3;

  const proteinCals = proteinGrams * 4;
  const fatCals = fatGrams * 9;
  const carbCals = targetCalories - (proteinCals + fatCals);
  const carbGrams = carbCals / 4;

  document.getElementById("results").innerHTML = `
    <h3>Results</h3>
    <p><strong>Maintenance Calories:</strong> ${maintenance.toFixed(0)} cal</p>
    <p><strong>Target Calories:</strong> ${targetCalories.toFixed(0)} cal</p>
    <p><strong>Protein:</strong> ${proteinGrams.toFixed(0)}g (${proteinCals.toFixed(0)} cal)</p>
    <p><strong>Fats:</strong> ${fatGrams.toFixed(0)}g (${fatCals.toFixed(0)} cal)</p>
    <p><strong>Carbs:</strong> ${carbGrams.toFixed(0)}g (${carbCals.toFixed(0)} cal)</p>
  `;
}
