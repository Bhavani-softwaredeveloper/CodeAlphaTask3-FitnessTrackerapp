// Load saved data from localStorage
let fitnessData = JSON.parse(localStorage.getItem("fitnessData")) || [];

// Function to update dashboard
function updateDashboard() {
  let totalSteps = fitnessData.reduce((sum, e) => sum + e.steps, 0);
  let totalWorkout = fitnessData.reduce((sum, e) => sum + e.workout, 0);
  let totalCalories = fitnessData.reduce((sum, e) => sum + e.calories, 0);

  // Set progress bar goals
  let stepsGoal = 10000;
  let workoutGoal = 60; // minutes
  let caloriesGoal = 500;

  document.getElementById("steps-value").textContent = totalSteps;
  document.getElementById("workout-value").textContent = totalWorkout;
  document.getElementById("calories-value").textContent = totalCalories;

  document.getElementById("steps-bar").style.width = Math.min((totalSteps / stepsGoal) * 100, 100) + "%";
  document.getElementById("workout-bar").style.width = Math.min((totalWorkout / workoutGoal) * 100, 100) + "%";
  document.getElementById("calories-bar").style.width = Math.min((totalCalories / caloriesGoal) * 100, 100) + "%";

  updateLog();
}

// Function to update log list
function updateLog() {
  const logList = document.getElementById("log-list");
  logList.innerHTML = "";
  fitnessData.forEach((entry, index) => {
    const li = document.createElement("li");
    li.textContent = `Steps: ${entry.steps}, Workout: ${entry.workout} min, Calories: ${entry.calories}`;
    logList.appendChild(li);
  });
}

// Add new entry
document.getElementById("fitness-form").addEventListener("submit", function(event) {
  event.preventDefault();

  let steps = parseInt(document.getElementById("steps").value);
  let workout = parseInt(document.getElementById("workout").value);
  let calories = parseInt(document.getElementById("calories").value);

  fitnessData.push({ steps, workout, calories });
  localStorage.setItem("fitnessData", JSON.stringify(fitnessData));

  document.getElementById("steps").value = "";
  document.getElementById("workout").value = "";
  document.getElementById("calories").value = "";

  updateDashboard();
});

// Initialize dashboard
updateDashboard();