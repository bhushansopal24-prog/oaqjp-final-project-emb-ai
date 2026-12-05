"""Client-side request helper for the Emotion Detector page."""

async function RunSentimentAnalysis() {
    const input = document.getElementById("textToAnalyze");
    const output = document.getElementById("system_response");
    const text = input.value;

    if (!text.trim()) {
        output.textContent = "Invalid text! Please try again!";
        output.className = "alert alert-danger mt-3 mb-0";
        return;
    }

    output.textContent = "Analyzing...";
    output.className = "alert alert-info mt-3 mb-0";

    try {
        const query = new URLSearchParams({ textToAnalyze: text });
        const response = await fetch("/emotionDetector?" + query.toString());
        const message = await response.text();

        output.textContent = message;
        output.className = response.ok
            ? "alert alert-success mt-3 mb-0"
            : "alert alert-danger mt-3 mb-0";
    } catch (error) {
        output.textContent = "Unable to contact the application. Please try again.";
        output.className = "alert alert-danger mt-3 mb-0";
    }
}
