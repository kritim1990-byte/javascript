// setTimeout example on mouseover
const timeoutp = document.getElementById("timeoutPara");

timeoutp.addEventListener("mouseover", () => {
    setTimeout(() => {
        timeoutp.textContent = "This message appeared after 3 seconds of hovering!";
        timeoutp.style.color = "blue";
    }, 3000);
});

// setInterval example on mouseover with start/stop logic
const intervalp = document.getElementById("intervalPara");
let intervalId = null; //stores the interval timer ID.

// Used to stop the interval later so it doesn’t repeat forever

intervalp.addEventListener("mouseover", () => {
    if (intervalId === null) { // Avoid multiple intervals
        intervalId = setInterval(() => {
            intervalp.textContent = "Message updated at " + new Date().toLocaleTimeString();
            intervalp.style.color = "green";
        }, 2000);
    }
});

intervalp.addEventListener("mouseout", () => {
    if (intervalId !== null) {  
        clearInterval(intervalId);  //Stops the running interval.
        intervalId = null;
        intervalp.textContent = "Hover over me to start a message that updates every 2 seconds.";
        intervalp.style.color = "black";
    }
});