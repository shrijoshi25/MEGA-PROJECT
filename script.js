const employees = {
    'RFID001': { id: 'EMP001', name: 'Rajesh Kumar', dept: 'IT', role: 'Engineer' },
    'RFID002': { id: 'EMP002', name: 'Priya Sharma', dept: 'HR', role: 'Manager' },
};

let currentEmployee = null;
let totalSessions = 0;

let locationData = {
    1: { entryTime: null, totalSeconds: 0, interval: null },
    2: { entryTime: null, totalSeconds: 0, interval: null },
    3: { entryTime: null, totalSeconds: 0, interval: null },
    4: { entryTime: null, totalSeconds: 0, interval: null },
    5: { entryTime: null, totalSeconds: 0, interval: null },
    6: { entryTime: null, totalSeconds: 0, interval: null }
};

function scanCard() {
    const card = document.getElementById("rfidInput").value.trim().toUpperCase();
    const emp = employees[card];

    if (!emp) return alert("Invalid RFID!");

    currentEmployee = emp;

    document.getElementById("employeeInfo").style.display = "block";
    document.getElementById("empId").textContent = emp.id;
    document.getElementById("empName").textContent = emp.name;
    document.getElementById("empDept").textContent = emp.dept;
    document.getElementById("empRole").textContent = emp.role;

    document.getElementById("rfidInput").value = "";
}

function checkIn(id) {
    if (!currentEmployee) return alert("Scan RFID card first!");

    const now = new Date();
    locationData[id].entryTime = now;

    document.getElementById(`entry${id}`).textContent = now.toLocaleTimeString();
    document.getElementById(`status${id}`).textContent = "Occupied";

    document.querySelector(`#location${id} .in`).disabled = true;
    document.querySelector(`#location${id} .out`).disabled = false;

    startTimer(id);
    totalSessions++;
    updateSummary(id);
}

function checkOut(id) {
    const now = new Date();
    const entry = locationData[id].entryTime;

    if (!entry) return;

    const seconds = Math.floor((now - entry) / 1000);
    locationData[id].totalSeconds += seconds;

    document.getElementById(`exit${id}`).textContent = now.toLocaleTimeString();
    document.getElementById(`status${id}`).textContent = "Available";

    stopTimer(id);

    document.querySelector(`#location${id} .in`).disabled = false;
    document.querySelector(`#location${id} .out`).disabled = true;

    locationData[id].entryTime = null;
    updateSummary();
}

function startTimer(id) {
    locationData[id].interval = setInterval(() => {
        const now = new Date();
        const entry = locationData[id].entryTime;
        const elapsed = Math.floor((now - entry) / 1000);
        document.getElementById(`timer${id}`).textContent = formatTime(elapsed);
    }, 1000);
}

function stopTimer(id) {
    clearInterval(locationData[id].interval);
    document.getElementById(`timer${id}`).textContent = "00:00:00";
}

function formatTime(s) {
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
}

function updateSummary(currentId = null) {
    let visited = 0;
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        if (locationData[i].totalSeconds > 0) visited++;
        total += locationData[i].totalSeconds;
    }

    document.getElementById("totalLocations").textContent = visited;
    document.getElementById("totalTime").textContent = formatTime(total);

    if (currentId)
        document.getElementById("currentLocation").textContent =
            document.querySelector(`#location${currentId} h3`).textContent;

    document.getElementById("totalSessions").textContent = totalSessions;
}
