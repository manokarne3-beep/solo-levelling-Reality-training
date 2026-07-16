let users = {};
let currentUser = null;
let questTypes = ["Arms", "Core", "Legs", "Full Body"];
let currentQuestIndex = 0;

function register() {
  const username = document.getElementById("username").value;
  if (!username) {
    alert("Please enter your name!");
    return;
  }
  currentUser = username;

  if (localStorage.getItem(username)) {
    users[username] = JSON.parse(localStorage.getItem(username));
    showDashboard();
  } else {
    document.getElementById("register").style.display = "none";
    document.getElementById("guide").style.display = "block";
  }
}

function chooseMonarch(type) {
  users[currentUser] = {
    level: 1,
    rank: "E-Rank",
    monarch: type,
    questsCompleted: 0,
    lastQuestDate: null
  };
  localStorage.setItem(currentUser, JSON.stringify(users[currentUser]));
  showDashboard();
}

function showDashboard() {
  let user = users[currentUser];
  document.getElementById("user").textContent = currentUser;
  document.getElementById("monarch").textContent = user.monarch;
  document.getElementById("rank").textContent = user.rank;
  document.getElementById("level").textContent = user.level;
  document.getElementById("questsCompleted").textContent = user.questsCompleted;

  document.getElementById("register").style.display = "none";
  document.getElementById("guide").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("questPage").style.display = "none";
}

function startQuest() {
  document.getElementById("dashboard").style.display = "none";
  const questPage = document.getElementById("questPage");
  questPage.style.display = "block";

  let questType = questTypes[currentQuestIndex % questTypes.length];
  document.getElementById("questTitle").textContent = questType + " Training Quest";

  let tasks = getQuestTasks(questType);
  const questTasks = document.getElementById("questTasks");
  questTasks.innerHTML = "";

  tasks.forEach(task => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.onchange = checkQuestCompletion;
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + task));
    questTasks.appendChild(label);
    questTasks.appendChild(document.createElement("br"));
  });
}

function getQuestTasks(type) {
  if (type === "Arms") return ["20 Push-ups", "15 Bicep curls", "Tricep dips", "Fight training: punches"];
  if (type === "Core") return ["30 Sit-ups", "1 min Plank", "Russian twists", "Fight training: core strikes"];
  if (type === "Legs") return ["20 Squats", "15 Lunges", "Calf raises", "Fight training: kicks"];
  if (type === "Full Body") return ["Burpees x15", "Jumping jacks x30", "Mountain climbers x20", "Fight training: sparring"];
  return [];
}

function checkQuestCompletion() {
  const checkboxes = document.querySelectorAll("#questTasks input[type=checkbox]");
  const allChecked = Array.from(checkboxes).every(cb => cb.checked);
  if (allChecked) {
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Next Quest";
    nextBtn.onclick = () => completeQuest();
    document.getElementById("questTasks").appendChild(nextBtn);
  }
}

function completeQuest() {
  let user = users[currentUser];
  user.questsCompleted++;
  user.lastQuestDate = new Date().toDateString();

  currentQuestIndex++;

  // Level up only after completing full cycle (4 quests)
  if (user.questsCompleted % 4 === 0) {
    if (user.level < 150) user.level++;
    user.rank = getRank(user.level);
    alert("Cycle complete! You leveled up to " + user.rank);
  }

  localStorage.setItem(currentUser, JSON.stringify(user));

  document.getElementById("questPage").style.display = "none";
  showDashboard();
}

function getRank(level) {
  if (level < 25) return "E-Rank";
  if (level < 50) return "D-Rank";
  if (level < 75) return "C-Rank";
  if (level < 100) return "B-Rank";
  if (level < 125) return "A-Rank";
  if (level < 150) return "S-Rank";
  return "Monarch";
}

function dailyCheck() {
  let user = users[currentUser];
  let today = new Date().toDateString();
  if (user.lastQuestDate !== today) {
    user.level = Math.max(1, user.level - 1);
    user.rank = getRank(user.level);
    localStorage.setItem(currentUser, JSON.stringify(user));
  }
}

function resetUser() {
  localStorage.removeItem(currentUser);
  alert("Progress reset! Please restart with a new name.");
  location.reload();
}
