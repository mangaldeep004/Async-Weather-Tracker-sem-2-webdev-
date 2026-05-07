const form = document.getElementById("eventForm");
const eventsList = document.getElementById("eventsList");
const clearBtn = document.getElementById("clearEvents");
const sortBtn = document.getElementById("sortEvents");

let events = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("desc").value;

  events.push({ title, date, time, category, desc });
  renderEvents();
  form.reset();
});

clearBtn.addEventListener("click", function () {
  events = [];
  renderEvents();
});

sortBtn.addEventListener("click", function () {
  events.sort((a, b) => new Date(a.date) - new Date(b.date));
  renderEvents();
});

function renderEvents() {
  eventsList.innerHTML = "";

  if (events.length === 0) {
    eventsList.innerHTML = `<p id="emptyMsg">No events added yet.</p>`;
    return;
  }

  events.forEach(ev => {
    const div = document.createElement("div");
    div.className = "event";
    div.innerHTML = `
      <strong>${ev.title}</strong><br>
      ${ev.date} ${ev.time ? ev.time : ""}<br>
      <em>${ev.category}</em><br>
      ${ev.desc}
    `;
    eventsList.appendChild(div);
  });
}