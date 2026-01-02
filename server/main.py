import os
import shutil

import cv2
import joblib
import numpy as np
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI() 

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("models/model.pkl")
 

def brownness_index(hsv_image):
    h, s, v = cv2.split(hsv_image)
    mask = ((h >= 15) & (h <= 35)) & (s > 50) & (v > 50)
    return np.sum(mask) / (hsv_image.shape[0] * hsv_image.shape[1])


def extract_color_histogram(image, bins=(16, 16, 16)):
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    hist = cv2.calcHist([hsv], [0, 1, 2], None, bins, [0, 180, 0, 256, 0, 256])
    cv2.normalize(hist, hist)
    return hist.flatten()


def extract_features(image):
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    brown_index = brownness_index(hsv)
    hist_features = extract_color_histogram(image)
    features = np.hstack([hist_features, brown_index])
    return features


@app.post("/predict")
async def predict_image(file: UploadFile = File(...)):
    temp_path = f"temp_{file.filename}"
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    img = cv2.imread(temp_path)
    os.remove(temp_path)

    if img is None:
        return {"error": "Gagal membaca gambar"}

    features = np.array([extract_features(img)])
    prediction = model.predict(features)[0]
    probs = model.predict_proba(features)[0]

    return {
        "predicted_label": str(prediction),
        "confidence": float(np.max(probs))
    }
