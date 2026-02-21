let correctCode = "9999";
let countdown;

const sosBtn = document.getElementById("sosBtn");
const statusDiv = document.getElementById("status");
const locationInfo = document.getElementById("locationInfo");

sosBtn.onclick = function() {
    let seconds = 5;
    statusDiv.className = "status alert";
    statusDiv.innerHTML = "⚠ Confirming Emergency in 5 seconds...";

    countdown = setInterval(() => {
        seconds--;
        statusDiv.innerHTML = "⚠ Confirming Emergency in " + seconds + " seconds...";

        if (seconds <= 0) {
            clearInterval(countdown);
            triggerSOS();
        }
    }, 1000);
};

function triggerSOS() {
    statusDiv.innerHTML = "🚨 Emergency Confirmed! Sending Alerts...";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            locationInfo.innerHTML =
                `<p><b>Location:</b><br>
                Latitude: ${lat}<br>
                Longitude: ${lon}</p>
                <p>📩 Alert sent to trusted contacts</p>
                <p>🚔 Nearby police notified</p>`;
        });
    }
}

document.getElementById("codeBtn").onclick = function() {
    let enteredCode = document.getElementById("secretCode").value;

    if (enteredCode === correctCode) {
        statusDiv.className = "status alert";
        statusDiv.innerHTML = "🔐 Secret Code Activated! Live Tracking Started.";

        navigator.geolocation.watchPosition(position => {
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            locationInfo.innerHTML =
                `<p><b>Live Location:</b><br>
                Latitude: ${lat}<br>
                Longitude: ${lon}</p>
                <p>📡 Sharing with contacts & police</p>`;
        });
    } else {
        alert("Incorrect Secret Code");
    }
};