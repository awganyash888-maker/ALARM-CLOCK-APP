let alarms = [];

// Current Time Display
setInterval(() => {

    const now = new Date();

    document.getElementById("clock").innerText =
        now.toLocaleTimeString();

    document.getElementById("date").innerText =
        now.toDateString();

}, 1000);

// Set Alarm
function setAlarm(){

    let time =
    document.getElementById("alarmTime").value;

    if(time === ""){
        alert("Select Time");
        return;
    }

    alarms.push(time);

    displayAlarms();
}

// Display Alarm List
function displayAlarms(){

    let list =
    document.getElementById("alarmList");

    list.innerHTML = "";

    alarms.forEach((alarm,index)=>{

        let li =
        document.createElement("li");

        li.innerHTML =
        `${alarm}
        <button onclick="deleteAlarm(${index})">
        Delete
        </button>`;

        list.appendChild(li);
    });
}

// Delete Alarm
function deleteAlarm(index){

    alarms.splice(index,1);

    displayAlarms();
}

// Alarm Checker
setInterval(()=>{

    let now = new Date();

    let currentTime =
        String(now.getHours()).padStart(2,"0")
        + ":" +
        String(now.getMinutes()).padStart(2,"0");

    alarms.forEach(alarm=>{

        if(alarm === currentTime){

            alert("⏰ Alarm Ringing!");

        }

    });

},1000);