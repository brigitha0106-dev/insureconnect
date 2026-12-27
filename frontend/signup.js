const API = "http://localhost:4321";

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("signupForm");
  const errorBox = document.getElementById("errorBox");

  const userid = document.getElementById("userid");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirm");
  const name = document.getElementById("name");
  const address = document.getElementById("address");
  const country = document.getElementById("country");
  const zip = document.getElementById("zip");

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.style.display = "block";
  }

  function hideError() {
    errorBox.style.display = "none";
  }

  function isAlpha(str) { return /^[A-Za-z ]+$/.test(str); }
  function isNumeric(str) { return /^[0-9]+$/.test(str); }
  function isValidEmail(e) { return /\S+@\S+\.\S+/.test(e); }

  email.addEventListener("input", () => {
    if (email.value && !isValidEmail(email.value)) showError("Enter a valid email address");
    else hideError();
  });

  password.addEventListener("input", () => {
    if (password.value && password.value.length < 7) showError("Password must be at least 7 characters");
    else hideError();
  });

  confirm.addEventListener("input", () => {
    if (confirm.value && confirm.value !== password.value) showError("Passwords do not match");
    else hideError();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideError();

    const sex = document.querySelector('input[name="sex"]:checked');
    const role = document.querySelector('input[name="role"]:checked');
    const languageNodes = document.querySelectorAll('input[name="language"]:checked');
    const languages = Array.from(languageNodes).map(l => l.value);

    // Validations
    if (userid.value.length < 5) return showError("User ID must be at least 5 characters");
    if (!isValidEmail(email.value)) return showError("Invalid email address");
    if (password.value.length < 7) return showError("Password too short");
    if (password.value !== confirm.value) return showError("Passwords do not match");
    if (!isAlpha(name.value)) return showError("Name must contain only letters");
    if (!address.value) return showError("Address is required");
    if (!country.value) return showError("Please select a country");
    if (!isNumeric(zip.value)) return showError("ZIP must be numeric");
    if (!sex) return showError("Select gender");
    if (!role) return showError("Select account type");

    try {
      const response = await fetch(`${API}/v1/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userid: userid.value.trim(),
          name: name.value.trim(),
          email: email.value.trim().toLowerCase(),
          password: password.value,
          role: role.value,
          address: address.value.trim(),
          country: country.value,
          zip: zip.value,
          gender: sex.value,
          languages: languages
        })
      });

      const data = await response.json();

      if (!response.ok) return showError(data.error || "Registration failed");

      alert("Account created successfully!");
      window.location.href = "login.html";

    } catch (err) {
      showError("Server error. Make sure the backend is running.");
    }
  });
});
