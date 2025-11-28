const form = document.getElementById("userForm");
const inputs = form.querySelectorAll("input");
const submitBtn = document.getElementById("submitBtn");
const successBox = document.getElementById("successBox");

function validate() {
  let valid = true;

  // Toggle submit button
  if (valid) {
    submitBtn.disabled = false;
    submitBtn.classList.add("active");
  } else {
    submitBtn.disabled = true;
    submitBtn.classList.remove("active");
  }
}

inputs.forEach((input) => {
  input.addEventListener("keyup", validate);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successBox.style.display = "block";
  form.reset();
  submitBtn.disabled = true;
  submitBtn.classList.remove("active");
});
