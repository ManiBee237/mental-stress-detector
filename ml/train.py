import pandas as pd, json, os, joblib
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import f1_score, accuracy_score, classification_report

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DATA = os.path.join(BASE_DIR, "data", "stress_small.csv")
ART_DIR = os.path.join(BASE_DIR, "artifacts")
os.makedirs(ART_DIR, exist_ok=True)

def train(data_path: str | None = None):
  path = data_path or DEFAULT_DATA
  df = pd.read_csv(path).dropna(subset=["text","label"])
  X, y = df["text"].astype(str).values, df["label"].astype(int).values

  Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
  pipe = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1,2), max_features=30000,
                              lowercase=True, strip_accents="unicode", stop_words="english")),
    ("clf", LogisticRegression(max_iter=500, class_weight="balanced", solver="liblinear"))
  ])
  pipe.fit(Xtr, ytr)
  yhat = pipe.predict(Xte)

  metrics = {
    "f1": float(f1_score(yte, yhat)),
    "acc": float(accuracy_score(yte, yhat)),
    "report": classification_report(yte, yhat, output_dict=True)
  }
  joblib.dump(pipe, os.path.join(ART_DIR, "model.joblib"))
  with open(os.path.join(ART_DIR, "metrics.json"), "w") as f: json.dump(metrics, f, indent=2)
  return metrics
