/* ---------- SETTINGS ----------
   DEMO_MODE = true  -> checks credentials in the browser (NOT secure, for presenting only).
   DEMO_MODE = false -> sends them to the server through loginRequest() below. */
const DEMO_MODE = true;
const DEMO_ADMIN = { email: "admin@flashcart.com", password: "Admin@123" };

const USER_HOME = "FlashCart.html";
const ADMIN_HOME = "admin-dashboard.html";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const title = document.getElementById("loginTitle");
  const message = document.getElementById("message");
  const signupArea = document.getElementById("signupArea");
  const roleButtons = document.querySelectorAll(".role-btn");
  let role = "user"; // current mode

  // 1. Switch between User and Admin
  roleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      role = btn.dataset.role;
      roleButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      title.textContent = role === "admin" ? "Admin Sign In" : "Sign In";
      signupArea.hidden = role === "admin"; // admins are not created from this page
      showMessage("");
    });
  });

  // 2. Handle the form submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!email || !password) {
      showMessage("Enter your email or mobile number and your password.", "error");
      return;
    }

    try {
      const result = await loginRequest(email, password, role);
      if (!result.ok) {
        showMessage(result.message, "error");
        return;
      }
      sessionStorage.setItem("flashcart:session", JSON.stringify({ email, role: result.role }));
      showMessage("Signed in. Redirecting...", "success");
      window.location.href = result.role === "admin" ? ADMIN_HOME : USER_HOME;
    } catch {
      showMessage("Could not sign in. Check your connection and try again.", "error");
    }
  });

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type ? `is-${type}` : "";
  }
});

/* ---------- LOGIN CHECK ----------
   Returns { ok, role, message }. Replace the demo branch with a real API call. */
async function loginRequest(email, password, role) {
  if (DEMO_MODE) {
    if (role === "admin") {
      const valid = email === DEMO_ADMIN.email && password === DEMO_ADMIN.password;
      return valid
        ? { ok: true, role: "admin" }
        : { ok: false, message: "Incorrect admin email or password." };
    }
    return { ok: true, role: "user" }; // demo: any user details are accepted
  }

  const res = await fetch("/api/login", {  // agree this endpoint with your backend teammate
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role }),
  });
  const data = await res.json();
  return res.ok
    ? { ok: true, role: data.role }          // the SERVER decides the role
    : { ok: false, message: data.message || "Sign in failed." };
}