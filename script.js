function updateClock() {
    let now = new Date();

    let time = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    document.getElementById("clock").innerHTML = time;
}

updateClock();

setInterval(updateClock, 1000);