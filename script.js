const weight = document.querySelector(".weight");
const height = document.querySelector(".height");
const button = document.querySelector(".button");
const result = document.querySelector(".result");

// BMI = weight(kg) / (height(m) * height(m))
function calculateBMI() {
  let hvalue = parseFloat(height.value);
  let wvalue = parseFloat(weight.value);

  if (isNaN(hvalue) || isNaN(wvalue) || hvalue <= 0 || wvalue <= 0) {
    result.textContent = "Please enter valid values!";
    return;
  }

  let BMI = wvalue / (hvalue * hvalue);
  BMI = BMI.toFixed(2);

  if (BMI < 18.5) {
    result.textContent = `BMI: ${BMI} Underweight`;
  } else if (BMI < 24.9) {
    result.textContent = `BMI: ${BMI} Normal Weight`;
  } else if (BMI < 29.9) {
    result.textContent = `BMI: ${BMI} Over Weight`;
  } else if (BMI < 34.9) {
    result.textContent = `BMI: ${BMI} Obesity (Class I)`;
  } else if (BMI < 39.9) {
    result.textContent = `BMI: ${BMI} Obesity (Class II)`;
  } else {
    result.textContent = `BMI: ${BMI} Obesity (Class III)`;
  }
}

button.addEventListener("click", calculateBMI);
