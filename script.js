/* ==========================================================
   1. NAVIGATION ENTRE PAGES
========================================================== */
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const page = link.dataset.page;

    // Activer le lien cliqué
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    // Afficher la bonne page
    document.querySelectorAll(".page").forEach(sec => sec.classList.remove("active"));
    document.getElementById(page).classList.add("active");
  });
});

/* ==========================================================
   3. GRAPHIQUES
========================================================== */
let oxygenChart, bpmChart, calChart;

function initCharts() {
  oxygenChart = new Chart(document.getElementById("oxygenChart"), {
    type: "line",
    data: { labels: [], datasets: [{ label: "Oxygène (O₂ %)", data: [], borderWidth: 2, borderColor: "rgba(57, 143, 255, 1)", backgroundColor: "rgba(14, 110, 165, 0.2)", fill:true }] },
    options: { responsive:true, animation:false, scales:{ y:{ min:90, max:100 } } }
  });

  bpmChart = new Chart(document.getElementById("bpmChart"), {
    type: "line",
    data: { labels: [], datasets: [{ label: "BPM", data: [], borderWidth: 2 }] },
  });

  calChart = new Chart(document.getElementById("calChart"), {
    type: "line",
    data: { labels: [], datasets: [{ label: "Calories", data: [], borderWidth: 2 }] },
  });
}

initCharts();

/* ==========================================================
   4. SIMULATION AUTO
========================================================== */
let interval = null;
let calories = 0;
let running = false;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function updateStats() {
  // Oxygène O2 entre 92% et 100%
  const oxygen = Math.floor(random(92, 100));
  const bpm = Math.floor(random(60, 130));
  calories += random(0.2, 0.8);

  document.getElementById("oxygenValue").textContent = oxygen + " %";
  document.getElementById("bpmValue").textContent = bpm + " bpm";
  document.getElementById("calValue").textContent = calories.toFixed(1) + " kcal";

  // Ajouter aux graphiques
  oxygenChart.data.labels.push("");
  oxygenChart.data.datasets[0].data.push(oxygen);
  oxygenChart.update();

  bpmChart.data.labels.push("");
  bpmChart.data.datasets[0].data.push(bpm);
  bpmChart.update();

  calChart.data.labels.push("");
  calChart.data.datasets[0].data.push(calories.toFixed(1));
  calChart.update();
}

/* ==========================================================
   5. CONTROLES : START / PAUSE / STOP
========================================================== */
document.getElementById("startBtn").onclick = () => {
  if (running) return;

  running = true;
  interval = setInterval(updateStats, 1000);

  document.getElementById("pauseBtn").disabled = false;
  document.getElementById("stopBtn").disabled = false;
};

document.getElementById("pauseBtn").onclick = () => {
  clearInterval(interval);
  running = false;
};

document.getElementById("stopBtn").onclick = () => {
  clearInterval(interval);
  running = false;
  calories = 0;

  document.getElementById("oxygenValue").textContent = "-- %";
  document.getElementById("bpmValue").textContent = "-- bpm";
  document.getElementById("calValue").textContent = "-- kcal";

  // Réinitialiser les graphiques
  oxygenChart.data.labels = [];
  oxygenChart.data.datasets[0].data = [];
  oxygenChart.update();

  bpmChart.data.labels = [];
  bpmChart.data.datasets[0].data = [];
  bpmChart.update();

  calChart.data.labels = [];
  calChart.data.datasets[0].data = [];
  calChart.update();
};

/* ==========================================================
   6. ANNÉE AUTOMATIQUE
========================================================== */
document.getElementById("year").textContent = new Date().getFullYear();

/* ==========================================================
   7. Thème clair / sombre
========================================================== */
const themeIcon = document.getElementById("themeIcon");
let theme = localStorage.getItem("theme") || "light";

document.body.classList.add(theme);
themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";

document.getElementById("themeToggle").addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
      document.body.classList.replace("dark", "light");
      themeIcon.className = "fa-solid fa-moon";
      localStorage.setItem("theme", "light");
  } else {
      document.body.classList.replace("light", "dark");
      themeIcon.className = "fa-solid fa-sun";
      localStorage.setItem("theme", "dark");
  }
});

/* ==========================================================
   8. Modal Introduction
========================================================== */
const introModal = document.getElementById("introModal");
const openIntroModal = document.getElementById("openIntroModal");
const closeIntroModal = document.getElementById("closeIntroModal");

openIntroModal.onclick = () => introModal.style.display = "block";
closeIntroModal.onclick = () => introModal.style.display = "none";

window.onclick = (e) => {
    if (e.target === introModal) {
        introModal.style.display = "none";
    }
};
