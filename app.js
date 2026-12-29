
const app = document.querySelector("main");
const navButtons = document.querySelectorAll("nav button");

const exercises = [
  ["Barbell Bench Press", "Chest"],
  ["Flat Dumbbell Chest Press", "Chest"],
  ["Incline Dumbbell Press", "Chest"],
  ["Barbell Incline Press", "Chest"],
  ["Dumbbell Fly", "Chest"],
  ["Cable Fly", "Chest"],
  ["Push-ups", "Chest"],
  ["Barbell Row", "Back"],
  ["Dumbbell Row", "Back"],
  ["Lat Pulldown", "Back"],
  ["Seated Cable Row", "Back"],
  ["Pull-ups", "Back"],
  ["Overhead Press", "Shoulders"],
  ["Machine Shoulder Press", "Shoulders"],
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

function loadDays() {
  const saved = JSON.parse(
    localStorage.getItem("forge-days") || "[]"
  );

  return saved.map((day, index) =>
    typeof day === "string"
      ? {
          id: "day-" + index,
          name: day,
          exercises: []
        }
      : {
          id: day.id || "day-" + index,
          name: day.name,
          exercises: day.exercises || []
        }
  );
}

let days = loadDays();
let selectedDayId = null;

function saveDays() {
  localStorage.setItem("forge-days", JSON.stringify(days));
}

function saveProfile() {
  localStorage.setItem("forge-profile", JSON.stringify(profile));
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function buttonStyle() {
  return `
    background:#24c8bd;
    color:#090b0d;
    border:0;
    border-radius:8px;
    padding:11px 15px;
    font-weight:bold;
    margin-top:10px;
  `;
}

function inputStyle() {
  return `
    width:100%;
    padding:12px;
    margin:6px 0 12px;
    background:#090b0d;
    color:white;
    border:1px solid #273034;
    border-radius:8px;
  `;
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
        <p class="muted">Built through consistency.</p>
      </div>
      <div class="card">
        <h2>Your training starts here.</h2>
        <p class="muted">
          Build your programme and track every workout.
        </p>
      </div>
    `;
  }

  if (page === "exercises") {
    app.innerHTML = `
      <h1>Exercise Library</h1>
      <input id="exerciseSearch"
        placeholder="Search exercises..."
        style="${inputStyle()}">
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
              <strong>${safe(e[0])}</strong>
              <p class="muted">${safe(e[1])}</p>
            </div>
          `).join("");
    }

    search.addEventListener("input", displayExercises);
    displayExercises();
  }

  if (page === "training") {
    renderTraining();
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
        <input id="profileName"
          value="${safe(profile.name || "")}"
          placeholder="Your name"
          style="${inputStyle()}">

        <label>Fitness goal</label>
        <select id="profileGoal" style="${inputStyle()}">
          ${["Weight loss","Muscle gain","Body recomposition"]
            .map(g => `
              <option ${profile.goal === g ? "selected" : ""}>
                ${g}
              </option>
            `).join("")}
        </select>

        <label>Weight unit</label>
        <select id="profileUnit" style="${inputStyle()}">
          <option ${profile.unit === "kg" ? "selected" : ""}>kg</option>
          <option ${profile.unit === "lb" ? "selected" : ""}>lb</option>
        </select>

        <button id="saveProfile" style="${buttonStyle()}">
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

function renderTraining() {
  const day = days.find(d => d.id === selectedDayId);

  if (selectedDayId && !day) {
    selectedDayId = null;
  }

  if (!selectedDayId) {
    app.innerHTML = `
      <h1>My Training</h1>

      <div class="card">
        <h2>Create a training day</h2>
        <input id="dayName"
          placeholder="e.g. Push Day"
          style="${inputStyle()}">
        <button id="addDay" style="${buttonStyle()}">
          + Create day
        </button>
      </div>

      <h2>Your training days</h2>
      <div id="trainingDays">
        ${days.map(d => `
          <div class="card">
            <button data-open-day="${safe(d.id)}"
              style="width:100%;text-align:left;background:none;
              color:white;border:0;padding:0;">
              <h2 class="accent">${safe(d.name)} →</h2>
              <p class="muted">
                ${d.exercises.length} exercises · Tap to open
              </p>
            </button>
          </div>
        `).join("")}
      </div>
    `;

    document.querySelector("#addDay").onclick = () => {
      const name = document.querySelector("#dayName").value.trim();
      if (!name) return;

      days.push({
        id: "day-" + Date.now(),
        name,
        exercises: []
      });

      saveDays();
      renderTraining();
    };

    document.querySelectorAll("[data-open-day]").forEach(button => {
      button.onclick = () => {
        selectedDayId = button.dataset.openDay;
        renderTraining();
      };
    });

    return;
  }

  app.innerHTML = `
    <button id="backToDays"
      style="background:none;color:#24c8bd;border:0;padding:8px 0;">
      ← All training days
    </button>

    <h1>${safe(day.name)}</h1>

    <div class="card">
      <h2 class="accent">Add an exercise</h2>

      <label>Choose exercise</label>
      <select id="newExercise" style="${inputStyle()}">
        ${exercises.map(e => `
          <option value="${safe(e[0])}">
            ${safe(e[0])} — ${safe(e[1])}
          </option>
        `).join("")}
      </select>

      <label>Sets</label>
      <input id="newSets" type="number" min="1"
        value="3" style="${inputStyle()}">

      <label>Reps</label>
      <input id="newReps" type="number" min="1"
        value="10" style="${inputStyle()}">

      <label>Weight (${profile.unit || "kg"})</label>
      <input id="newWeight" type="number" min="0"
        step="0.5" placeholder="Enter weight"
        style="${inputStyle()}">

      <button id="addExercise" style="${buttonStyle()}">
        + Add to ${safe(day.name)}
      </button>
    </div>

    <h2>Your exercises</h2>

    <div id="dayExercises">
      ${day.exercises.map((e, index) => `
        <div class="card">
          <h3>${safe(e.name)}</h3>

          <label>Sets</label>
          <input data-index="${index}" data-field="sets"
            type="number" min="1" value="${safe(e.sets)}"
            style="${inputStyle()}">

          <label>Reps</label>
          <input data-index="${index}" data-field="reps"
            type="number" min="1" value="${safe(e.reps)}"
            style="${inputStyle()}">

          <label>Weight (${profile.unit || "kg"})</label>
          <input data-index="${index}" data-field="weight"
            type="number" min="0" step="0.5"
            value="${safe(e.weight)}"
            style="${inputStyle()}">

          <button data-save="${index}" style="${buttonStyle()}">
            Save changes
          </button>

          <button data-remove="${index}"
            style="background:#35191b;color:#ff7777;
            border:0;border-radius:8px;padding:10px;margin-left:8px;">
            Remove
          </button>
        </div>
      `).join("") || `
        <div class="card">
          <p class="muted">
            No exercises added yet. Choose your first exercise above.
          </p>
        </div>
      `}
    </div>
  `;

  document.querySelector("#backToDays").onclick = () => {
    selectedDayId = null;
    renderTraining();
  };

  document.querySelector("#addExercise").onclick = () => {
    const name = document.querySelector("#newExercise").value;
    const sets = Number(document.querySelector("#newSets").value);
    const reps = Number(document.querySelector("#newReps").value);
    const weight = Number(document.querySelector("#newWeight").value || 0);

    if (sets < 1 || reps < 1 || weight < 0 ||
        !Number.isFinite(sets) || !Number.isFinite(reps) ||
        !Number.isFinite(weight)) {
      alert("Please enter valid sets, reps and weight.");
      return;
    }

    day.exercises.push({ name, sets, reps, weight });
    saveDays();
    renderTraining();
  };

  document.querySelectorAll("[data-save]").forEach(button => {
    button.onclick = () => {
      const index = Number(button.dataset.save);
      const fields = document.querySelectorAll(
        `[data-index="${index}"]`
      );

      const updated = {};
      fields.forEach(field => {
        updated[field.dataset.field] = Number(field.value);
      });

      if (updated.sets < 1 || updated.reps < 1 ||
          updated.weight < 0 ||
          !Number.isFinite(updated.sets) ||
          !Number.isFinite(updated.reps) ||
          !Number.isFinite(updated.weight)) {
        alert("Please enter valid values.");
        return;
      }

      Object.assign(day.exercises[index], updated);
      saveDays();
      alert("Exercise updated!");
    };
  });

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.onclick = () => {
      const index = Number(button.dataset.remove);
      day.exercises.splice(index, 1);
      saveDays();
      renderTraining();
    };
  });
}

const pages = [
  "home",
  "exercises",
  "training",
  "progress",
  "profile"
];

navButtons.forEach((button, index) => {
  button.dataset.page = pages[index];
  button.onclick = () => {
    selectedDayId = null;
    showPage(pages[index]);
  };
});

saveDays();
showPage("home");
