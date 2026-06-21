const API_URL = "https://aatmanirbhar-nari-backend-rmu6.onrender.com/api/auth";

// ======================
// REGISTER
// ======================
async function register() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {

    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    const data = await res.json();

    alert(data.message);

  } catch (err) {

    console.log(err);
    alert("Server Error");

  }
}

// ======================
// LOGIN
// ======================
async function login() {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {

    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await res.json();

    console.log(data);

    if (data.token) {

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful");

      // ✅ Profile page open hoga
     window.location.href = "dashboard.html";

    } else {

      alert(data.message);

    }

  } catch (err) {

    console.log(err);
    alert("Server Error");

  }
}