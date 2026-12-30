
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
    const history = JSON.parse(
      localStorage.getItem("forge-workout-history") || "[]"
    );

    const totalExercises = history.reduce(
      (total, session) => total + session.exercises.length,
      0
    );

    app.innerHTML = `
      <div class="card" style="
        position:relative;
        overflow:hidden;
        min-height:270px;
        background:linear-gradient(135deg,#172124,#0d1113);
        border-color:#28504e;
      ">
        <div style="position:relative;z-index:2;max-width:70%;">
          <p class="accent" style="letter-spacing:3px;font-size:11px;">
            WELCOME TO FORGE FIT
          </p>
          <h1 style="font-size:30px;line-height:1.2;">
            IMPROVING YOU.
          </h1>
          <p class="muted">Built through consistency.</p>
          <p style="color:#fff;font-weight:bold;margin-top:25px;">
            YOUR TRAINING STARTS HERE.
          </p>
        </div>

        <svg viewBox="0 0 300 390"
          style="position:absolute;right:-35px;bottom:-45px;
          width:65%;height:100%;opacity:.27;">
          <g fill="#aeb8ba" stroke="#24c8bd"
            stroke-opacity=".35" stroke-width="2">
            <path d="M118 105 Q65 45 38 85 Q5 120 30 180
            Q48 207 73 175 L105 135 L125 160
            L175 160 L195 135 L227 175 Q252 207 270 180
            Q295 120 262 85 Q235 45 182 105
            L165 135 L135 135Z"/>
            <path d="M125 110 Q105 75 125 45
            Q150 15 175 45 Q195 75 175 110
            L165 145 L135 145Z"/>
            <path d="M120 145 Q100 160 105 220
            L90 300 L110 380 L190 380 L210 300
            L195 220 Q200 160 180 145
            Q150 175 120 145Z"/>
          </g>
          <path d="M150 165 L150 360 M120 225 Q150 250 180 225"
            fill="none" stroke="#182124" stroke-width="7"/>
        </svg>
      </div>

      <h2 class="accent">YOUR JOURNEY</h2>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="card" style="margin:0;">
          <h1 class="accent">${history.length}</h1>
          <p class="muted">Workouts completed</p>
        </div>
        <div class="card" style="margin:0;">
          <h1 class="accent">${totalExercises}</h1>
          <p class="muted">Exercises performed</p>
        </div>
      </div>

      <div class="card">
        <h2>Your next step</h2>
        <p class="muted">
          Build your programme, put in the work and track your progress.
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
    const history = JSON.parse(
      localStorage.getItem("forge-workout-history") || "[]"
    );

    const totalExercises = history.reduce(
      (total, session) => total + session.exercises.length,
      0
    );

    let historyHtml = "";

    history.forEach(session => {
      historyHtml +=
        '<div class="card">' +
        '<h3>' + safe(session.dayName) + '</h3>' +
        '<p class="muted">' +
        new Date(session.date).toLocaleDateString() +
        '</p>';

      session.exercises.forEach(exercise => {
        historyHtml +=
          '<div style="border-top:1px solid #273034;padding-top:10px;">' +
          '<strong>' + safe(exercise.name) + '</strong>';

        exercise.sets.forEach((set, i) => {
          historyHtml +=
            '<p class="muted">Set ' + (i + 1) + ': ' +
            safe(String(set.weight)) + ' ' +
            safe(profile.unit || "kg") + ' × ' +
            safe(String(set.reps)) + ' reps ' +
            (set.completed ? '✓' : '') +
            '</p>';
        });

        historyHtml += '</div>';
      });

      historyHtml += '</div>';
    });

    if (!history.length) {
      historyHtml =
        '<p class="muted">No workouts completed yet.</p>';
    }

    app.innerHTML = `
      <h1>Your Progress</h1>
      <div class="card">
        <h2 class="accent">Your journey</h2>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div>
            <h1>${history.length}</h1>
            <p class="muted">Workouts completed</p>
          </div>
          <div>
            <h1>${totalExercises}</h1>
            <p class="muted">Exercises performed</p>
          </div>
        </div>
      </div>
      <h2>Workout history</h2>
      ${historyHtml}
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
    <button id="startWorkout" style="${buttonStyle()}">
  START WORKOUT
</button>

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
  document.querySelector("#startWorkout").onclick = () => {
  if (!day.exercises.length) {
    alert("Add some exercises before starting your workout.");
    return;
  }

  renderLiveWorkout(day.id);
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
function renderLiveWorkout(dayId) {
  const day = days.find(d => d.id === dayId);
  if (!day) return;

  let history = JSON.parse(
    localStorage.getItem("forge-workout-history") || "[]"
  );

  const previous = history.find(session => session.dayId === dayId);

  let restSeconds = 90;
  let timerInterval = null;

  const workout = day.exercises.map(exercise => {
    const old = previous?.exercises.find(e => e.name === exercise.name);

    return {
      name: exercise.name,
      sets: Array.from({ length: Number(exercise.sets) }, (_, i) => ({
        weight: old?.sets[i]?.weight ?? exercise.weight,
        reps: old?.sets[i]?.reps ?? exercise.reps,
        completed: false
      }))
    };
  });

  function draw() {
    app.innerHTML = `
      <button id="cancelWorkout"
        style="background:none;color:#24c8bd;border:0;padding:8px 0;">
        ← Back to programme
      </button>

      <h1>Live Workout</h1>
      <p class="muted">${safe(day.name)}</p>

      <div class="card">
        <h2 class="accent">Rest timer</h2>
        <input id="restLength" type="number" min="1"
          value="90" style="${inputStyle()}">
        <h1 id="timerDisplay">01:30</h1>
        <button id="startRest" style="${buttonStyle()}">
          Start rest
        </button>
      </div>

      ${workout.map((exercise, i) => `
        <div class="card">
          <h3>${safe(exercise.name)}</h3>
          ${exercise.sets.map((set, j) => `
            <div style="border-top:1px solid #273034;padding-top:10px;margin-top:10px;">
              <strong>Set ${j + 1}</strong>
              <p class="muted">
                Previous: ${previous?.exercises.find(e => e.name === exercise.name)?.sets[j]
                  ? previous.exercises.find(e => e.name === exercise.name).sets[j].weight + " " + (profile.unit || "kg") + " × " + previous.exercises.find(e => e.name === exercise.name).sets[j].reps + " reps"
                  : "No previous result"}
              </p>
              <label>Weight (${profile.unit || "kg"})</label>
              <input data-ex="${i}" data-set="${j}" data-field="weight"
                type="number" min="0" step="0.5"
                value="${safe(set.weight)}" style="${inputStyle()}">
              <label>Reps</label>
              <input data-ex="${i}" data-set="${j}" data-field="reps"
                type="number" min="1"
                value="${safe(set.reps)}" style="${inputStyle()}">
              <label>
                <input type="checkbox" data-ex="${i}" data-set="${j}"
                  data-field="completed">
                Set completed
              </label>
            </div>
          `).join("")}
        </div>
      `).join("")}

      <button id="finishWorkout" style="${buttonStyle()}">
        Finish and save workout
      </button>
    `;

    document.querySelector("#cancelWorkout").onclick = () => {
      clearInterval(timerInterval);
      renderTraining();
    };

    document.querySelectorAll("[data-ex]").forEach(input => {
      input.onchange = () => {
        const i = Number(input.dataset.ex);
        const j = Number(input.dataset.set);
        const field = input.dataset.field;

        workout[i].sets[j][field] =
          field === "completed" ? input.checked : Number(input.value);
      };
    });

    document.querySelector("#startRest").onclick = () => {
      clearInterval(timerInterval);
      restSeconds = Math.max(1, Number(
        document.querySelector("#restLength").value
      ) || 90);

      const display = document.querySelector("#timerDisplay");
      let remaining = restSeconds;

      function updateTimer() {
        display.textContent =
          String(Math.floor(remaining / 60)).padStart(2, "0") +
          ":" +
          String(remaining % 60).padStart(2, "0");
      }

      updateTimer();

      timerInterval = setInterval(() => {
        remaining--;
        updateTimer();

        if (remaining <= 0) {
          clearInterval(timerInterval);
          display.textContent = "Rest complete!";
        }
      }, 1000);
    };

    document.querySelector("#finishWorkout").onclick = () => {
      clearInterval(timerInterval);

      history.unshift({
        dayId,
        dayName: day.name,
        date: new Date().toISOString(),
        exercises: workout
      });

      localStorage.setItem(
        "forge-workout-history",
        JSON.stringify(history)
      );

      alert("Workout saved! Great work.");
      renderTraining();
    };
  }

  draw();
}
saveDays();
showPage("home");
