// Tabs
function openTab(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Greeting
const hour = new Date().getHours();
let greet = "Take today slowly.";

if (hour < 12) greet = "Good morning. Be gentle today 🌱";
else if (hour < 18) greet = "Good afternoon. You’re doing enough 🌤️";
else greet = "Good evening. Rest is allowed 🌙";

document.getElementById("greeting").innerText = greet;

// Affirmations
const affirmations = [
  "You don’t need to be strong today.",
  "Healing doesn’t rush.",
  "Even quiet days matter.",
  "You are allowed to feel this.",
  "Still here. Still trying. Enough."
];

document.getElementById("affirmation").innerText =
  affirmations[Math.floor(Math.random() * affirmations.length)];

// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
}

if (localStorage.getItem("dark") === "true") {
  document.body.classList.add("dark");
}

// Routine
function saveRoutine() {
  localStorage.setItem("routine", routine.value);
}

// Habits
let habits = JSON.parse(localStorage.getItem("habits")) || [];

function addHabit() {
  if (!habitInput.value) return;
  habits.push({ text: habitInput.value, done: false });
  habitInput.value = "";
  localStorage.setItem("habits", JSON.stringify(habits));
  renderHabits();
}

function renderHabits() {
  habitList.innerHTML = "";
  habits.forEach((h, i) => {
    habitList.innerHTML += `
      <li>
        <input type="checkbox" ${h.done ? "checked" : ""} 
        onclick="toggleHabit(${i})"> ${h.text}
      </li>`;
  });
}

function toggleHabit(i) {
  habits[i].done = !habits[i].done;
  localStorage.setItem("habits", JSON.stringify(habits));
}

renderHabits();

// Food
function saveFood() {
  localStorage.setItem("food", JSON.stringify({
    breakfast: breakfast.value,
    lunch: lunch.value,
    dinner: dinner.value,
    water: water.value
  }));
}

// Journal
function saveThought() {
  let all = JSON.parse(localStorage.getItem("thoughts")) || [];
  all.push({ date: new Date().toDateString(), text: journal.value });
  localStorage.setItem("thoughts", JSON.stringify(all));
  journal.value = "";
  renderThoughts();
}

function renderThoughts() {
  let all = JSON.parse(localStorage.getItem("thoughts")) || [];
  entries.innerHTML = all.map(t =>
    `<p><b>${t.date}</b><br>${t.text}</p>`
  ).join("");
}

renderThoughts();
