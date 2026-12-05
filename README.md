# DiagnoTech Model 1 - Clinical ML

Live demo (Azure): https://diagnotech-model-1-exehhheschgrdue8.italynorth-01.azurewebsites.net
API docs: https://diagnotech-model-1-exehhheschgrdue8.italynorth-01.azurewebsites.net/docs


Model 1 predicts a disease from symptoms and clinical data (61 features) using a trained scikit-learn model saved as a Joblib file.

## Files

- `notebooks/DiagnoTech_Model1_Clinical_ML.ipynb` - training notebook
- `models/DiagnoTech_Model1_Clinical_ML.joblib` - trained model
- `deployment/api.py` - FastAPI prediction API
- `deployment/main.py` - app entry point
- `docs/API_CONTRACT.md` - API contract for the Backend and Frontend teams

## Run

```bash
pip install -r requirements.txt
python -m uvicorn main:app --app-dir deployment --host 0.0.0.0 --port 8000
```

Open `http://127.0.0.1:8000/docs` to test the API.

## Endpoints

- `GET /health` - model status
- `GET /labels` - disease labels the model can predict
- `GET /features` - feature names the model expects, in order
- `POST /predict` - send features JSON, receive prediction and probabilities

See `docs/API_CONTRACT.md` for request and response shapes.