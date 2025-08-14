# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from transformers import pipeline

# app = Flask(__name__)
# CORS(app)  # Enable CORS for frontend requests

# # Load Hugging Face pre-trained model (Legal-BERT or a generic text classifier)
# classifier = pipeline("text-classification", model="nlptown/bert-base-multilingual-uncased-sentiment")

# @app.route("/predict", methods=["POST"])
# def predict():
#     try:
#         data = request.get_json()
#         case_text = data.get("text", "")

#         if not case_text:
#             return jsonify({"error": "No case details provided"}), 400

#         # AI model prediction
#         result = classifier(case_text)
#         prediction = result[0]["label"]
#         confidence = round(result[0]["score"] * 100, 2)

#         return jsonify({"outcome": prediction, "confidence": confidence})

#     except Exception as e:
#         return jsonify({"error": str(e)}), 500

# if __name__ == "__main__":
#     app.run(debug=True, host="0.0.0.0", port=5000)

from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import pipeline

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests

# Load Hugging Face models
classifier = pipeline("text-classification", model="nlptown/bert-base-multilingual-uncased-sentiment")
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

@app.route("/predict", methods=["POST"])
def predict():
    """Predicts legal case outcomes using AI"""
    try:
        data = request.get_json()
        case_text = data.get("text", "")

        if not case_text:
            return jsonify({"error": "No case details provided"}), 400

        # AI model prediction
        result = classifier(case_text)
        prediction = result[0]["label"]
        confidence = round(result[0]["score"] * 100, 2)

        return jsonify({"outcome": prediction, "confidence": confidence})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/summarize", methods=["POST"])
def summarize():
    """Summarizes case documents"""
    try:
        data = request.get_json()
        case_text = data.get("text", "")

        if not case_text:
            return jsonify({"error": "No case details provided"}), 400

        summary = summarizer(case_text, max_length=150, min_length=50, do_sample=False)
        summarized_text = summary[0]["summary_text"]

        return jsonify({"summary": summarized_text})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
