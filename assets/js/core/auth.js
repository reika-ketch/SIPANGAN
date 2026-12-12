function handleLogin(event) {
  event.preventDefault();

  const inputUsername = document.getElementById("inputUsername");
  const inputPassword = document.getElementById("inputPassword");
  const loginError = document.getElementById("loginError");

  if (!inputUsername || !inputPassword) return;

  const username = inputUsername.value.trim();
  const password = inputPassword.value;

  if (username === "admin" && password === "admin123") {
    window.setLoginStatus(true);

    const loginScreen = document.getElementById("loginScreen");
    const appLayout = document.getElementById("appLayout");
    if (loginScreen) loginScreen.classList.add("hidden");
    if (appLayout) appLayout.classList.remove("hidden");

    if (loginError) {
      loginError.textContent = "";
      loginError.classList.add("hidden");
    }

    if (typeof window.renderPage === "function") {
      window.renderPage("dashboard");
    }
  } else {
    if (loginError) {
      loginError.textContent = "Username atau password salah!";
      loginError.classList.remove("hidden");
    }
    inputPassword.value = "";
    inputPassword.focus();
  }
}

function handleTogglePassword() {
  const inputPassword = document.getElementById("inputPassword");
  const btnToggle = document.getElementById("btnTogglePassword");
  if (!inputPassword || !btnToggle) return;

  const isPassword = inputPassword.type === "password";
  inputPassword.type = isPassword ? "text" : "password";
  btnToggle.setAttribute("aria-pressed", isPassword ? "true" : "false");
  btnToggle.setAttribute(
    "aria-label",
    isPassword ? "Sembunyikan password" : "Tampilkan password"
  );
}

function handleLogout() {
  const konfirmasi = window.confirm("Apakah Anda yakin ingin keluar?");
  if (!konfirmasi) return;

  window.setLoginStatus(false);

  const loginScreen = document.getElementById("loginScreen");
  const appLayout = document.getElementById("appLayout");
  if (appLayout) appLayout.classList.add("hidden");
  if (loginScreen) loginScreen.classList.remove("hidden");

  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.reset();

  const inputPassword = document.getElementById("inputPassword");
  if (inputPassword) inputPassword.value = "";

  const loginError = document.getElementById("loginError");
  if (loginError) {
    loginError.textContent = "";
    loginError.classList.add("hidden");
  }
}

function checkAuth() {
  const isLoggedIn = window.getLoginStatus();

  const loginScreen = document.getElementById("loginScreen");
  const appLayout = document.getElementById("appLayout");

  if (isLoggedIn) {
    if (loginScreen) loginScreen.classList.add("hidden");
    if (appLayout) appLayout.classList.remove("hidden");

    if (typeof window.renderPage === "function") {
      window.renderPage("dashboard");
    }
  } else {
    if (loginScreen) loginScreen.classList.remove("hidden");
    if (appLayout) appLayout.classList.add("hidden");
  }
}

function initAuth() {
  if (typeof window.initStorage === "function") {
    window.initStorage();
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", window.handleLogin);
  }

  const btnTogglePassword = document.getElementById("btnTogglePassword");
  if (btnTogglePassword) {
    btnTogglePassword.addEventListener("click", window.handleTogglePassword);
  }

  const btnLogout = document.getElementById("btnLogout");
  if (btnLogout) {
    btnLogout.addEventListener("click", window.handleLogout);
  }

  window.checkAuth();
}

if (typeof window !== "undefined") {
  window.handleLogin = handleLogin;
  window.handleTogglePassword = handleTogglePassword;
  window.handleLogout = handleLogout;
  window.checkAuth = checkAuth;
  window.initAuth = initAuth;
}