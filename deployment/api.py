import os
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

MODEL_VERSION = "model1-clinical-v1"
DEFAULT_MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "DiagnoTech_Model1_Clinical_ML.joblib"
MODEL_PATH = Path(os.environ.get("MODEL_PATH", str(DEFAULT_MODEL_PATH)))

app = FastAPI(title="DiagnoTech Model 1 - Clinical ML API", version=MODEL_VERSION)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

_model = None
_model_error = None


def load_model():
    global _model, _model_error
    if _model is not None or _model_error is not None:
        return _model
    if not MODEL_PATH.exists():
        _model_error = f"Model file not found: {MODEL_PATH.name}"
        return None
    try:
        _model = joblib.load(MODEL_PATH)
    except Exception as exc:
        _model_error = f"Model failed to load: {exc}"
    return _model


def feature_names(model):
    names = getattr(model, "feature_names_in_", None)
    if names is not None:
        return [str(n) for n in names]
    steps = getattr(model, "named_steps", None)
    if steps:
        for step in steps.values():
            names = getattr(step, "feature_names_in_", None)
            if names is not None:
                return [str(n) for n in names]
    return None


def class_labels(model):
    classes = getattr(model, "classes_", None)
    if classes is not None:
        return [str(c) for c in classes]
    steps = getattr(model, "named_steps", None)
    if steps:
        for step in reversed(list(steps.values())):
            classes = getattr(step, "classes_", None)
            if classes is not None:
                return [str(c) for c in classes]
    return []


class PredictRequest(BaseModel):
    features: dict | list


@app.get("/health")
def health():
    model = load_model()
    return {
        "status": "ok" if model is not None else "model_missing",
        "model_loaded": model is not None,
        "model_version": MODEL_VERSION,
        "error": _model_error,
    }


@app.get("/labels")
def labels():
    model = load_model()
    if model is None:
        raise HTTPException(status_code=503, detail=_model_error or "Model not loaded")
    return {"labels": class_labels(model), "model_version": MODEL_VERSION}


@app.get("/features")
def features():
    model = load_model()
    if model is None:
        raise HTTPException(status_code=503, detail=_model_error or "Model not loaded")
    names = feature_names(model)
    return {
        "features": names,
        "count": len(names) if names else getattr(model, "n_features_in_", None),
        "model_version": MODEL_VERSION,
    }


@app.post("/predict")
def predict(request: PredictRequest):
    model = load_model()
    if model is None:
        raise HTTPException(status_code=503, detail=_model_error or "Model not loaded")
    names = feature_names(model)
    if isinstance(request.features, dict):
        if names:
            missing = [n for n in names if n not in request.features]
            if missing:
                raise HTTPException(status_code=422, detail={"missing_features": missing})
            row = {n: request.features[n] for n in names}
            frame = pd.DataFrame([row], columns=names)
        else:
            frame = pd.DataFrame([request.features])
    else:
        values = list(request.features)
        if names and len(values) != len(names):
            raise HTTPException(status_code=422, detail=f"Expected {len(names)} features, got {len(values)}")
        frame = pd.DataFrame([values], columns=names) if names else np.array([values], dtype=object)
    try:
        prediction = model.predict(frame)[0]
    except Exception as exc:
        raise HTTPException(status_code=422, detail=f"Prediction failed: {exc}")
    probabilities = {}
    if hasattr(model, "predict_proba"):
        try:
            proba = model.predict_proba(frame)[0]
            labels_list = class_labels(model)
            pairs = sorted(
                ((labels_list[i] if i < len(labels_list) else str(i), float(p)) for i, p in enumerate(proba)),
                key=lambda item: item[1],
                reverse=True,
            )
            probabilities = {label: round(prob, 4) for label, prob in pairs}
        except Exception:
            probabilities = {}
    return {
        "prediction": str(prediction),
        "probabilities": probabilities,
        "model_version": MODEL_VERSION,
    }
