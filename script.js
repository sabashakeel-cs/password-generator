const button = document.getElementById("Generatebtn")
const lengthInput = document.getElementById("length")
const result = document.getElementById("result")

function generatePassword() {
  const length = parseInt(lengthInput.value) || 12;

  if (isNaN(length) || length < 4 || length > 32) {
  alert("Password length must be between 4 and 32 characters.");
  return;
}

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  result.textContent = "🔑 " + password;
}
function resetGenerator() {
  lengthInput.value = 12;         // reset to default length
  lengthInput.style.border = "";  // clear any red border
  result.textContent = "";        // clear password result
}

button.addEventListener("click", generatePassword);
resetBtn.addEventListener("click", resetGenerator);