"""Emotion detection using IBM Watson NLP's emotion prediction service."""

from typing import Any, Dict, Optional

import requests

WATSON_EMOTION_URL = (
    "https://sn-watson-emotion.labs.skills.network/"
    "v1/watson.runtime.nlp.v1/NlpService/EmotionPredict"
)
MODEL_ID = "emotion_aggregated-workflow_lang_en_stock"
HEADERS = {"grpc-metadata-mm-model-id": MODEL_ID}


def emotion_detector(text_to_analyze: str) -> Optional[Dict[str, Any]]:
    """Analyze text and return five emotion scores plus dominant_emotion.

    Returns None when Watson NLP responds with HTTP 400 (invalid input).
    Raises requests.RequestException for network or other HTTP failures.
    """
    if not isinstance(text_to_analyze, str) or not text_to_analyze.strip():
        return None

    payload = {"raw_document": {"text": text_to_analyze}}

    response = requests.post(
        WATSON_EMOTION_URL,
        headers=HEADERS,
        json=payload,
        timeout=30,
    )

    # Watson returns HTTP 400 for text that cannot be analyzed.
    if response.status_code == 400:
        return None

    response.raise_for_status()
    response_data = response.json()

    emotions = response_data["emotionPredictions"][0]["emotion"]
    dominant_emotion = max(emotions, key=emotions.get)

    return {
        "anger": emotions["anger"],
        "disgust": emotions["disgust"],
        "fear": emotions["fear"],
        "joy": emotions["joy"],
        "sadness": emotions["sadness"],
        "dominant_emotion": dominant_emotion,
    }
