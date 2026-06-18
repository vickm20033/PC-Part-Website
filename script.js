let schedules = [];

function addSchedule() {

    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const start = document.getElementById("startTime").value;
    const end = document.getElementById("endTime").value;
    const rate = parseFloat(document.getElementById("hourlyRate").value);

    if (!name || !date || !start || !end || isNaN(rate) || rate < 0) {
        alert("Please complete all fields and enter a valid hourly wage.");
        return;
    }

    const startDate = new Date(`${date}T${start}`);
    const endDate = new Date(`${date}T${end}`);

    if (endDate <= startDate) {
        endDate.setDate(endDate.getDate() + 1);
    }

    const hours = (endDate - startDate) / (1000 * 60 * 60);
    const pay = Math.round(hours * rate * 100) / 100;

    schedules.push({
        name,
        date,
        start,
        end,
        hours,
        pay
    });

    displaySchedules();

    document.getElementById("name").value = "";
    document.getElementById("date").value = "";
    document.getElementById("startTime").value = "";
    document.getElementById("endTime").value = "";
    document.getElementById("hourlyRate").value = "";
}

function displaySchedules() {

    const table = document.getElementById("scheduleTable");
    let totalHours = 0;
    let totalPay = 0;

    table.innerHTML = "";

    schedules.forEach((schedule, index) => {
        totalHours += schedule.hours;
        totalPay += schedule.pay;

        const row = `
            <tr>
                <td>${schedule.name}</td>
                <td>${schedule.date}</td>
                <td>${schedule.start}</td>
                <td>${schedule.end}</td>
                <td>${schedule.hours.toFixed(2)}</td>
                <td>$${schedule.pay.toFixed(2)}</td>
                <td>
                    <button class="delete-btn" onclick="deleteSchedule(${index})">Delete</button>
                </td>
            </tr>
        `;

        table.innerHTML += row;
    });

    document.getElementById("totalHours").textContent = totalHours.toFixed(2);
    document.getElementById("totalPay").textContent = `$${totalPay.toFixed(2)}`;
}

function deleteSchedule(index) {
    schedules.splice(index, 1);
    displaySchedules();
}