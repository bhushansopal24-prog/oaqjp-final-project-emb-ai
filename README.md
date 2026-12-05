# Final project

## Emotion Detector

This project is an AI-based web application that analyzes text using the IBM Watson NLP Emotion Prediction service and identifies the five emotions: anger, disgust, fear, joy, and sadness. It also reports the dominant emotion.

## Project structure

```text
.
├── EmotionDetection/
│   ├── __init__.py
│   └── emotion_detection.py
├── static/
│   └── mywebscript.js
├── templates/
│   └── index.html
├── server.py
├── test_emotion_detection.py
└── requirements.txt
```

## Setup and run

Python 3.9 or newer is recommended.

```bash
python3 -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python3 server.py
```

Open http://127.0.0.1:5000 in your browser.

The application requires network access to the IBM Watson NLP Emotion Prediction service.

## Run unit tests

```bash
python3 -m unittest -v test_emotion_detection.py
```

## Static code analysis

```bash
python3 -m pylint server.py
```

You can also invoke Pylint through the helper in server.py:

```bash
python3 -c "from server import run_static_code_analysis; run_static_code_analysis()"
```

## Input validation

The web application rejects blank input with the message: `Invalid text! Please try again!`. Watson HTTP 400 responses are handled as invalid input as well.
