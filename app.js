// app.js

// 1. Default to const for DOM elements
const celsiusInput = document.getElementById("celsius");
const fahrenheitInput = document.getElementById("fahrenheit");

function updateFahrenheit() {
  // 2. Use === to check for empty input
  if (celsiusInput.value === "") { 
    fahrenheitInput.value = "";
    return;
  }
  
  // 3. Defensive parsing with fallback to avoid NaN
  const celsius = Number(celsiusInput.value) || 0; 
  const fahrenheit = (celsius * 9/5) + 32;
  
  fahrenheitInput.value = fahrenheit.toFixed(2);
}

function updateCelsius() {
  if (fahrenheitInput.value === "") {
    celsiusInput.value = "";
    return;
  }
  
  const fahrenheit = Number(fahrenheitInput.value) || 0;
  const celsius = (fahrenheit - 32) * 5/9;
  
  celsiusInput.value = celsius.toFixed(2);
}

// 4. Recalculate on every input event (live typing)
celsiusInput.addEventListener("input", updateFahrenheit);
fahrenheitInput.addEventListener("input", updateCelsius);