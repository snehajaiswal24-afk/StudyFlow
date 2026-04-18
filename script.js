console.log("StudyFlow Connected - Pinterest Edition 🌸");

/* STATE MANAGEMENT */
let tasks = JSON.parse(localStorage.getItem("sf_tasks")) || [];

/* DARK MODE LOGIC */
function applyMode(mode) {
    if (mode === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}

let currentMode = localStorage.getItem("sf_mode") || "light";
applyMode(currentMode);

const toggleBtn = document.getElementById("toggleMode");
if (toggleBtn) {
    toggleBtn.onclick = () => {
        currentMode = currentMode === "dark" ? "light" : "dark";
        localStorage.setItem("sf_mode", currentMode);
        applyMode(currentMode);
    };
}

/* ADD TASK FUNCTION */
function addTask() {
    const subject = document.getElementById("subject")?.value;
    const task = document.getElementById("task")?.value;
    const date = document.getElementById("date")?.value;
    const priority = document.getElementById("priority")?.value;

    if (!subject || !task || !date) {
        alert("Please fill all fields, dear! ✨");
        return;
    }

    tasks.push({
        id: Date.now(),
        subject,
        task,
        date,
        status: "Pending",
        priority
    });

    localStorage.setItem("sf_tasks", JSON.stringify(tasks));
    renderTasks();
}

/* RENDER TASKS & UPDATE CHART */
function renderTasks() {
    const taskListEl = document.getElementById("taskList");
    if (!taskListEl) return;

    taskListEl.innerHTML = "";

    tasks.forEach(t => {
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="task-info">
                <strong>${t.subject}</strong>: ${t.task} 
                <small style="color: var(--accent)">(${t.priority} Priority)</small>
            </div>
            <div class="task-actions">
                <button onclick="done(${t.id})" style="background: var(--success); padding: 5px 12px; margin-right: 5px;">✔</button>
                <button onclick="del(${t.id})" style="background: var(--danger); padding: 5px 12px;">✖</button>
            </div>
        `;
        taskListEl.appendChild(li);
    });

    updateStats();
}

/* DONE & DELETE */
function done(id) {
    const t = tasks.find(t => t.id === id);
    if (t) {
        t.status = "Completed";
        localStorage.setItem("sf_tasks", JSON.stringify(tasks));
        renderTasks();
    }
}

function del(id) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem("sf_tasks", JSON.stringify(tasks));
    renderTasks();
}

/* STATS & DOUGHNUT CHART LOGIC */
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "Completed").length;
    const pending = tasks.filter(t => t.status === "Pending").length;

    if (document.getElementById("total")) {
        document.getElementById("total").innerText = total;
        document.getElementById("completed").innerText = completed;
        document.getElementById("pending").innerText = pending;
    }

    // Call chart update
    if (document.getElementById('myChart')) {
        updateChart(completed, pending);
    }
}

function updateChart(done, pending) {
    const ctx = document.getElementById('myChart').getContext('2d');
    
    if (window.stChart) window.stChart.destroy();

    // Default data if no tasks
    const chartData = (done === 0 && pending === 0) ? [0, 1] : [done, pending];
    const chartColors = (done === 0 && pending === 0) ? ['#dcc4bb', '#dcc4bb'] : ['#a67362', '#dcc4bb'];

    window.stChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'Pending'],
            datasets: [{
                data: chartData,
                backgroundColor: chartColors,
                borderWidth: 0,
                spacing: 5
            }]
        },
        options: {
            cutout: '75%',
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { family: 'Plus Jakarta Sans', size: 12 },
                        color: '#a67362'
                    }
                }
            }
        }
    });
}

/* AUTHENTICATION */
function loginUser() {
    const email = document.getElementById("loginEmail")?.value.trim();
    const pass = document.getElementById("loginPass")?.value.trim();
    let users = JSON.parse(localStorage.getItem("sf_users")) || [];
    const user = users.find(u => u.email === email && u.pass === pass);

    if (!user) {
        alert("Invalid credentials!");
        return;
    }

    localStorage.setItem("sf_user", user.name);
    localStorage.setItem("sf_logged", "true");
    window.location.href = "dashboard.html";
}

function registerUser() {
    const name = document.getElementById("rname")?.value;
    const email = document.getElementById("remail")?.value;
    const pass = document.getElementById("rpass")?.value;

    if (!name || !email || !pass) {
        alert("Fill all fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("sf_users")) || [];
    if (users.find(u => u.email === email)) {
        alert("Email already registered!");
        return;
    }

    users.push({ name, email, pass });
    localStorage.setItem("sf_users", JSON.stringify(users));
    alert("Welcome to the club! Please login.");
    window.location.href = "index.html";
}

/* FEEDBACK */
function submitFeedback() {
    const name = document.getElementById("fname")?.value;
    const msg = document.getElementById("fmsg")?.value;
    if (!name || !msg) {
        document.getElementById("feedError").style.display = "block";
        return;
    }
    alert("Thank you for your feedback! 🌸☕");
    window.location.href = "dashboard.html";
}

/* INITIALIZE */
window.onload = () => {
    const name = localStorage.getItem("sf_user");
    if (name && document.getElementById("welcomeUser")) {
        document.getElementById("welcomeUser").innerText = "welcome, " + name.toLowerCase();
    }
    if (document.getElementById("taskList")) {
        renderTasks();
    }
};

function logoutUser() {
    localStorage.removeItem("sf_logged");
    window.location.href = "index.html";
}