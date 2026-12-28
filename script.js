
let monitoring = true;

let totalEvents = 0;
let threatCount = 0;
let highThreats = 0;
let normalEvents = 0;
let suspiciousEvents = 0;

let logs = [];

const eventTypes = [
    {
        name: "Normal Login Activity",
        category: "Authentication",
        severity: "Low",
        threat: false
    },
    {
        name: "Unusual Login Attempt",
        category: "Authentication",
        severity: "Medium",
        threat: true
    },
    {
        name: "Suspicious Traffic Pattern",
        category: "Network",
        severity: "High",
        threat: true
    },
    {
        name: "Repeated Failed Login",
        category: "Authentication",
        severity: "High",
        threat: true
    },
    {
        name: "Normal Data Transfer",
        category: "Network",
        severity: "Low",
        threat: false
    },
    {
        name: "Unusual Access Pattern",
        category: "Access Control",
        severity: "Medium",
        threat: true
    },
    {
        name: "Normal System Activity",
        category: "System",
        severity: "Low",
        threat: false
    }
];

// Update clock
function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// Generate simulated security event
function generateEvent() {

    if (!monitoring) return;

    const event =
        eventTypes[Math.floor(Math.random() * eventTypes.length)];

    const time = new Date().toLocaleTimeString();

    totalEvents++;

    if (event.threat) {
        threatCount++;
        suspiciousEvents++;

        if (event.severity === "High") {
            highThreats++;
        }
    } else {
        normalEvents++;
    }

    const log = {
        time: time,
        name: event.name,
        category: event.category,
        severity: event.severity,
        threat: event.threat
    };

    logs.unshift(log);

    // Keep the latest 30 records
    logs = logs.slice(0, 30);

    updateDashboard();
    updateLogs();
}

// Update dashboard statistics
function updateDashboard() {

    document.getElementById("totalEvents").textContent =
        totalEvents;

    document.getElementById("threatCount").textContent =
        threatCount;

    document.getElementById("highThreats").textContent =
        highThreats;

    const health = Math.max(
        0,
        100 - highThreats * 5 - (threatCount - highThreats) * 2
    );

    document.getElementById("health").textContent =
        health + "%";

    const normalPercent = totalEvents
        ? Math.round((normalEvents / totalEvents) * 100)
        : 0;

    const suspiciousPercent = totalEvents
        ? Math.round((suspiciousEvents / totalEvents) * 100)
        : 0;

    document.getElementById("normalBar").style.width =
        normalPercent + "%";

    document.getElementById("suspiciousBar").style.width =
        suspiciousPercent + "%";

    document.getElementById("normalValue").textContent =
        normalPercent + "%";

    document.getElementById("suspiciousValue").textContent =
        suspiciousPercent + "%";

    document.getElementById("threatOverview").textContent =
        `Total suspicious events: ${threatCount}
         | High severity: ${highThreats}
         | Normal events: ${normalEvents}`;
}

// Update alert table
function updateLogs() {

    const table = document.getElementById("alertTable");

    table.innerHTML = "";

    if (logs.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5">No security events recorded.</td>
            </tr>
        `;
        return;
    }

    logs.forEach(log => {

        const row = document.createElement("tr");

        const values = [
            log.time,
            log.name,
            log.category,
            log.severity,
            log.threat ? "Detected" : "Normal"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const severityCell = row.children[3];

        severityCell.innerHTML = "";

        const badge = document.createElement("span");
        badge.className = "severity " + log.severity.toLowerCase();
        badge.textContent = log.severity;

        severityCell.appendChild(badge);

        table.appendChild(row);
    });
}

// Start automatic monitoring simulation
let monitoringInterval = setInterval(() => {

    if (monitoring) {
        generateEvent();
    }

}, 3000);

// Start / Stop monitoring
function toggleMonitoring() {

    monitoring = !monitoring;

    const button = document.getElementById("monitorBtn");

    if (monitoring) {
        button.textContent = "Stop Monitoring";
        button.style.background = "#00b894";
    } else {
        button.textContent = "Start Monitoring";
        button.style.background = "#e74c3c";
    }
}

// Generate a test event manually
function generateTestEvent() {

    if (!monitoring) {
        alert("Please start monitoring first!");
        return;
    }

    generateEvent();
}

// Clear alert logs
function clearLogs() {

    logs = [];

    updateLogs();
}

// Initial dashboard
updateDashboard();
updateLogs();
