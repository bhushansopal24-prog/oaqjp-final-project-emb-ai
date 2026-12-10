"""Flask web application for IBM Watson emotion detection."""

import os

from flask import Flask, render_template, request

from EmotionDetection import emotion_detector

app = Flask(__name__)


@app.route("/", methods=["GET"])
def home():
    """Render the emotion detection page."""
    return render_template("index.html")


@app.route("/emotionDetector", methods=["GET"])
def detect_emotion():
    """Analyze submitted text and return a readable emotion summary."""
    text_to_analyze = request.args.get("textToAnalyze", "")

    if not text_to_analyze or not text_to_analyze.strip():
        return "Invalid text! Please try again!", 400

    try:
        result = emotion_detector(text_to_analyze)
    except Exception:
        app.logger.exception("Emotion detection request failed")
        return "Emotion detection service is unavailable. Please try again.", 502

    if result is None:
        return "Invalid text! Please try again!", 400

    return (
        "For the given statement, the system response is "
        f"'anger': {result['anger']}, "
        f"'disgust': {result['disgust']}, "
        f"'fear': {result['fear']}, "
        f"'joy': {result['joy']} and "
        f"'sadness': {result['sadness']}. "
        f"The dominant emotion is {result['dominant_emotion']}."
    )


def run_static_code_analysis():
    """Run Pylint on this server module when explicitly requested."""
    from pylint.lint import Run

    Run(["server.py"], exit=False)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=False)
