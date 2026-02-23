/* =====================
   DATA STORAGE
===================== */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let tests = JSON.parse(localStorage.getItem("tests")) || [];
let subjectTime = JSON.parse(localStorage.getItem("subjectTime")) || {
  Physics: 0,
  Chemistry: 0,
  Biology: 0
};

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("tests", JSON.stringify(tests));
  localStorage.setItem("subjectTime", JSON.stringify(subjectTime));
}

/* =====================
   COUNTDOWN
===================== */
const examDate = new Date("2026-05-03").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const diff = examDate - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const cd = document.getElementById("countdown");
  cd.innerText = days + " days remaining";
  if (days < 100) cd.style.color = "red";
}, 1000);

/* =====================
   TIMER
===================== */
let seconds = 0;
let timerInterval;

function startTimer() {
  timerInterval = setInterval(() => {
    seconds++;
    document.getElementById("timer").innerText =
      new Date(seconds * 1000).toISOString().substr(11, 8);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  const subject = document.getElementById("subject").value;
  subjectTime[subject] += seconds;
  seconds = 0;
  saveData();
}

/* =====================
   TASKS
===================== */
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<input type="checkbox" ${t.done ? "checked" : ""} 
      onclick="toggleTask(${i})"> ${t.text}`;
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value) return;
  tasks.push({ text: input.value, done: false });
  input.value = "";
  saveData();
  renderTasks();
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  saveData();
  renderTasks();
}

renderTasks();

/* =====================
   TEST ANALYTICS
===================== */
let chart;

function addTest() {
  const name = testName.value;
  const p = +phy.value;
  const c = +chem.value;
  const b = +bio.value;
  if (!name) return;

  tests.push({ name, p, c, b });
  saveData();
  drawChart();
}

function drawChart() {
  const labels = tests.map(t => t.name);
  const phyData = tests.map(t => t.p);
  const chemData = tests.map(t => t.c);
  const bioData = tests.map(t => t.b);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("marksChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        { label: "Physics", data: phyData },
        { label: "Chemistry", data: chemData },
        { label: "Biology", data: bioData }
      ]
    }
  });
}

drawChart();

/* =====================
   SYLLABUS TRACKER SAVE
===================== */
document.querySelectorAll("input[type='checkbox']").forEach(cb => {
  cb.addEventListener("change", saveData);
});
