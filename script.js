// Mobile Menu
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// English Voice Only
function speakEnglish(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

// Zoom
function zoomIn() {
    document.body.style.transform = "scale(1.1)";
}

function zoomOut() {
    document.body.style.transform = "scale(1)";
}

// Hotspot Info
function showHotspotInfo(message) {
    alert(message);
}