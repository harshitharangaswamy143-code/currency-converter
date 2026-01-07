document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = JSON.parse(localStorage.getItem("currencyUser"));

  if (!user) {
    alert("Please register first!");
    return;
  }

  if (email === user.email && password === user.password) {
    alert("Login successful!");
    window.location.href = "home.html"; // HOME PAGE
  } else {
    alert("Invalid email or password!");
  }
});
