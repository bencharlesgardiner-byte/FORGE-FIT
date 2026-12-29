
const app = document.querySelector("main");
const navButtons = document.querySelectorAll("nav button");

const exercises = [
  ["Barbell Bench Press", "Chest"],
  ["Incline Dumbbell Press", "Chest"],
  ["Dumbbell Fly", "Chest"],
  ["Push-ups", "Chest"],
  ["Barbell Row", "Back"],
  ["Lat Pulldown", "Back"],
  ["Seated Cable Row", "Back"],
  ["Pull-ups", "Back"],
  ["Overhead Press", "Shoulders"],
  ["Lateral Raises", "Shoulders"],
  ["Reverse Fly", "Shoulders"],
  ["Barbell Curl", "Biceps"],
  ["Dumbbell Curl", "Biceps"],
  ["Hammer Curl", "Biceps"],
  ["Cable Pushdown", "Triceps"],
  ["Skull Crushers", "Triceps"],
  ["Squats", "Legs"],
  ["Romanian Deadlift", "Legs"],
  ["Leg Press", "Legs"],
  ["Leg Curl", "Legs"],
  ["Calf Raises", "Legs"],
  ["Plank", "Core"],
  ["Cable Crunch", "Core"],
  ["Hanging Knee Raises", "Core"],
  ["Wrist Curls", "Forearms"],
  ["Farmer's Carry", "Forearms"]
];

let profile = JSON.parse(
  localStorage.getItem("forge-profile") || "{}"
);

function saveProfile() {
  localStorage.setItem(
    "forge-profile",
    JSON.stringify(profile)
  );
}

function showPage(page) {
  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  if (page === "home") {
    app.innerHTML = `
      <h1>Welcome to FORGE FIT</h1>
      <div class="card">
        <h2 class="accent">IMPROVING YOU.</h2>
        <p class="muted">
          Built through consistency.
        </p>
      </div>
      <div class="card">
        <h2>Your training starts here.</h2>
        <p class="muted">
          Build your own programme and track every workout.
        </p>
      </div>
    `;
  }

  if (page === "exercises") {
    app.innerHTML = `
      <h1>Exercise Library</h1>
      <input id="exerciseSearch"
        placeholder="Search exercises..."
        style="width:100%;padding:12px;background:#121619;
        color:white;border:1px solid #273034;border-radius:9px">

      <div id="exerciseList"></div>
    `;

    const search = document.querySelector("#exerciseSearch");

    function displayExercises() {
      const term = search.value.toLowerCase();

      document.querySelector("#exerciseList").innerHTML =
        exercises
          .filter(e =>
            e[0].toLowerCase().includes(term) ||
            e[1].toLowerCase().includes(term)
          )
          .map(e => `
            <div class="card">
              <strong>${e[0]}</strong>
              <p class="muted">${e[1]}</p>
            </div>
          `).join("");
    }

    search.addEventListener("input", displayExercises);
    displayExercises();
  }

  if (page === "training") {
    app.innerHTML = `
      <h1>My Training</h1>
      <div class="card">
        <h2>Create a training day</h2>
        <input id="dayName"
          placeholder="e.g. Push Day"
          style="width:100%;padding:12px;background:#090b0d;
          color:white;border:1px solid #273034;border-radius:9px">
        <button id="addDay" style="margin-top:12px">
          Create day
        </button>
      </div>
      <div id="trainingDays"></div>
    `;

    let days = JSON.parse(
      localStorage.getItem("forge-days") || "[]"
    );

    function displayDays() {
      document.querySelector("#trainingDays").innerHTML =
        days.map(day => `
          <div class="card">
            <h2>${day}</h2>
          </div>
        `).join("");
    }

    document.querySelector("#addDay").onclick = () => {
      const name = document.querySelector("#dayName").value.trim();
      if (!name) return;

      days.push(name);

      localStorage.setItem(
        "forge-days",
        JSON.stringify(days)
      );

      displayDays();
      document.querySelector("#dayName").value = "";
    };

    displayDays();
  }

  if (page === "progress") {
    app.innerHTML = `
      <h1>Your Progress</h1>
      <div class="card">
        <h2 class="accent">Your journey</h2>
        <p class="muted">
          Workout history, personal records and strength
          trends will be built here.
        </p>
      </div>
    `;
  }

  if (page === "profile") {
    app.innerHTML = `
      <h1>Your Profile</h1>

      <div class="card">
        <label>Name</label>
        <input id="profileName" value="${profile.name || ""}"
          placeholder="Your name">

        <label>Fitness goal</label>
        <select id="profileGoal">
          ${["Weight loss","Muscle gain","Body recomposition"]
            .map(g => `<option ${profile.goal === g ? "selected" : ""}>${g}</option>`)
            .join("")}
        </select>

        <label>Weight unit</label>
        <select id="profileUnit">
          <option ${profile.unit === "kg" ? "selected" : ""}>kg</option>
          <option ${profile.unit === "lb" ? "selected" : ""}>lb</option>
        </select>

        <button id="saveProfile" style="margin-top:15px">
          Save profile
        </button>
      </div>
    `;

    document.querySelector("#saveProfile").onclick = () => {
      profile = {
        name: document.querySelector("#profileName").value,
        goal: document.querySelector("#profileGoal").value,
        unit: document.querySelector("#profileUnit").value
      };

      saveProfile();
      alert("Profile saved!");
    };
  }
}

navButtons.forEach((button, index) => {
  const pages = [
    "home",
    "exercises",
    "training",
    "progress",
    "profile"
  ];

  button.dataset.page = pages[index];

  button.onclick = () => showPage(pages[index]);
});

showPage("home");
