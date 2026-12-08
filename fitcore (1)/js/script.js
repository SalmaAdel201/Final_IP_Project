// Get the form
const form = document.querySelector(".form form");

// Each field has one rule: it returns an error message, or "" if the value is valid
const rules = {
  fname: (value) => validateName(value, "First name"),
  lname: (value) => validateName(value, "Last name"),

  email: (value) => {
    if (value === "") return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address";
    return "";
  },

  phone: (value) => {
    if (value === "") return "Phone number is required";
    const digits = value.replace(/\D/g, ""); // keep digits only
    if (!/^\+?[\d\s()-]+$/.test(value) || digits.length < 10 || digits.length > 15) {
      return "Enter a valid phone number (10-15 digits)";
    }
    return "";
  },

  goals: (value) => {
    if (value.length < 10) return "Please write at least 10 characters";
    return "";
  },
};

function validateName(value, label) {
  if (value === "") return label + " is required";
  if (value.length < 2) return label + " must be at least 2 characters";
  // \p{L} accepts letters from any language, including Arabic
  if (!/^[\p{L}\p{M}\s'-]+$/u.test(value)) return label + " must contain letters only";
  return "";
}

// Show or clear the error under a field
function validateField(id) {
  const input = document.getElementById(id);
  const message = rules[id](input.value.trim());

  let error = document.getElementById(id + "-error");
  if (!error) {
    error = document.createElement("small");
    error.id = id + "-error";
    error.style.cssText = "display:block; color:#DC2626; font-family:system-ui; margin-top:5px;";
    input.after(error);
  }

  error.textContent = message;
  input.style.borderColor = message ? "#DC2626" : "#D1D5DC";

  return message === "";
}

// Check a field when the user leaves it, and again while they fix a mistake
Object.keys(rules).forEach((id) => {
  const input = document.getElementById(id);

  input.addEventListener("blur", () => validateField(id));
  input.addEventListener("input", () => {
    const error = document.getElementById(id + "-error");
    if (error && error.textContent) validateField(id);
  });
});

// Check all fields on submit
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  // map runs every check, so all errors appear at once
  const results = Object.keys(rules).map(validateField);

  if (results.every(Boolean)) {
    alert("Welcome to FitCore! Your form was submitted successfully.");
    form.reset();
  } else {
    form.querySelector(`#${Object.keys(rules)[results.indexOf(false)]}`).focus();
  }
});

// "Start Your Journey" button scrolls to the membership form
document.querySelector(".buttons button").addEventListener("click", () => {
  document.querySelector(".section4").scrollIntoView({ behavior: "smooth" });
});
