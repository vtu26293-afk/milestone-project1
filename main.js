let eventQueue = [];

function addEvent() {
    let eventName = document.getElementById("eventName").value;

    if (eventName === "") {
        alert("Please enter event name");
        return;
    }

    eventQueue.push(eventName);

    let list = document.getElementById("eventList");
    let li = document.createElement("li");
    li.textContent = eventName;
    list.appendChild(li);

    document.getElementById("eventName").value = "";
}

function processEvents() {
    let output = document.getElementById("outputBox");
    output.innerHTML = "";

    if (eventQueue.length === 0) {
        alert("No events to process!");
        return;
    }

    let i = 0;

    let interval = setInterval(function () {
        if (i < eventQueue.length) {
            output.innerHTML += 
                "Processing Event: " + eventQueue[i] + "<br>";
            i++;
        } else {
            clearInterval(interval);
            output.innerHTML += "<br>All Events Synchronized Successfully!";
            eventQueue = [];
            document.getElementById("eventList").innerHTML = "";
        }
    }, 1000);
}