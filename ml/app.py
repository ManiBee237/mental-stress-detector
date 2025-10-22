from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os, joblib, json, shutil
from typing import List, Optional

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ART_DIR = os.path.join(BASE_DIR, "artifacts")
DATA_DIR = os.path.join(BASE_DIR, "data")
os.makedirs(ART_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)

app = FastAPI(title="Stress Detector ML")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","http://localhost:4000"],
    allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

MODEL_PATH = os.path.join(ART_DIR, "model.joblib")

class PredictIn(BaseModel):
    text: str

def load_model():
    return joblib.load(MODEL_PATH) if os.path.exists(MODEL_PATH) else None

@app.get("/health")
def health(): return {"ok": True}

@app.post("/train")
def train_endpoint():
    from train import train
    return {"status": "trained", "metrics": train()}

@app.post("/train_csv")
async def train_csv(file: UploadFile = File(...)):
    # save uploaded CSV and train on it
    up_path = os.path.join(DATA_DIR, "uploaded.csv")
    with open(up_path, "wb") as f: shutil.copyfileobj(file.file, f)
    from train import train
    metrics = train(up_path)
    return {"status": "trained", "metrics": metrics, "source": "uploaded.csv"}

@app.post("/predict")
def predict_endpoint(payload: PredictIn):
    t = payload.text.strip()
    if len(t) < 5: return {"error":"Text too short"}
    model = load_model()
    if model is None: return {"error":"Model not trained yet. Call /train first."}

    prob = float(model.predict_proba([t])[0][1])
    # level computed here (frontend may override with Settings)
    lvl = "high" if prob>=0.66 else "medium" if prob>=0.33 else "low"

    try:
        vec = model.named_steps["tfidf"]; clf = model.named_steps["clf"]
        import numpy as np
        idxs = np.argsort(clf.coef_[0])[-10:][::-1]
        top_words = [vec.get_feature_names_out()[i] for i in idxs]
    except Exception: top_words = []

    return {"stress_prob": prob, "stress_level": lvl, "top_words": top_words}
