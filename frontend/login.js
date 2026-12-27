const API = "http://localhost:4321";

document.addEventListener("DOMContentLoaded", function () {

  const loginForm = document.getElementById("loginForm");
  const forgotLink = document.getElementById("forgotPassword");

  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value.trim().toLowerCase();
      const password = document.getElementById("password").value.trim();

      try {
        const response = await fetch(`${API}/v1/user/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
          alert(data.error || "Invalid Email or Password");
          return;
        }

        // Save token and user info
        localStorage.setItem("token", data.token);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", data.user.role);
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("userId", data.user.id);

        // Redirect based on role
       if (data.user.role === "agent") {
    window.location.href = "agentdash.html";
} else if (data.user.role === "client") {
    window.location.href = "agents.html";
} else if (data.user.role === "admin") {
    window.location.href = "admindash.html";
}
      } catch (err) {
        alert("Server error. Make sure the backend is running.");
      }
    });
  }

  if (forgotLink) {
    forgotLink.addEventListener("click", async function (e) {
      e.preventDefault();

      const email = prompt("Enter your registered email:");
      if (!email) return;

      const newPassword = prompt("Enter your new password:");
      if (!newPassword || newPassword.length < 4) {
        alert("Password must be at least 4 characters");
        return;
      }

      try {
        const response = await fetch(`${API}/v1/user/reset-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim().toLowerCase(), newPassword })
        });

        const data = await response.json();

        if (!response.ok) {
          alert(data.error || "Email not found");
          return;
        }

        alert("Password reset successful! Use the new password to login.");

      } catch (err) {
        alert("Server error. Make sure the backend is running.");
      }
    });
  }
});
