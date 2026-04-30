// Fake database (local storage)
let resources = JSON.parse(localStorage.getItem("resources")) || [];

function signup(e) {
  e.preventDefault();
  alert("User Registered!");
  window.location = "login.html";
}

function login(e) {
  e.preventDefault();
  alert("Login Successful!");
  window.location = "index.html";
}

function uploadResource(e) {
  e.preventDefault();

  let subject = document.getElementById("subject").value;
  let type = document.getElementById("type").value;
  let link = document.getElementById("link").value;

  resources.push({ subject, type, link });
  localStorage.setItem("resources", JSON.stringify(resources));

  alert("Uploaded!");
}

function loadSubjects() {
  let resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";

  resources.forEach(r => {
    resultDiv.innerHTML += `
      <div>
        <h3>${r.subject}</h3>
        <p>${r.type}</p>
        <a href="${r.link}" target="_blank">Open</a>
      </div>
    `;
  });
}

function askAI() {
  let q = document.getElementById("question").value;
  document.getElementById("answer").innerText =
    "AI Response for: " + q + " (Connect backend API later)";
}