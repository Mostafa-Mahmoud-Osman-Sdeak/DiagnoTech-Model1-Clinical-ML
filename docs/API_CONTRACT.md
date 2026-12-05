# Model 1 API Contract

Base URL (local): `http://127.0.0.1:8000`

## GET /health

Response:

```json
{
  "status": "ok",
  "model_loaded": true,
  "model_version": "model1-clinical-v1",
  "error": null
}
```

## GET /labels

Response:

```json
{
  "labels": ["disease_a", "disease_b"],
  "model_version": "model1-clinical-v1"
}
```

## GET /features

Returns the exact feature names and order the model was trained on. The Frontend form fields must match these names.

## POST /predict

Request (features by name, recommended):

```json
{
  "features": {
    "age": 45,
    "bmi": 27.5,
    "gender": "male"
  }
}
```

Send every feature returned by `GET /features`. Missing features return HTTP 422 with the missing names.

Response:

```json
{
  "prediction": "disease_a",
  "probabilities": {
    "disease_a": 0.82,
    "disease_b": 0.11
  },
  "model_version": "model1-clinical-v1"
}
```

Probabilities are sorted from highest to lowest. The prediction is an initial model output, not a medical diagnosis.
