from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from model_utils import predict_fake_news

app = FastAPI(
    title="AI Fake News Detection Pipeline Server API System Engine Dashboard Core",
    description="FastAPI Core Network Endpoint Application Layer processing module components target systems scripts validation context templates framework loops check info.",
    version="1.0.0"
)

# React App data validation cross origin permission rules routing setup values map
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Connects to any front-end architecture endpoints frameworks tracking ports standard mapping variables loops
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ArticleInput(BaseModel):
    text: str = Field(..., min_length=10, description="Input string character limit context lengths validation checks parsing fields structure parameters.")

@app.get("/")
def read_root():
    return {
        "status": "Online",
        "engine": "FastAPI BERT Architecture Framework",
        "message": "AI Classification Backend Server parameters initialized and active templates setup system loops verify instructions."
    }

@app.post("/predict")
def process_classification(article: ArticleInput):
    try:
        prediction_payload = predict_fake_news(article.text)
        if "error" in prediction_payload:
            raise HTTPException(status_code=400, detail=prediction_payload["error"])
        return prediction_payload
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Core Model Engine Pipeline Exception Fault Trigger Trace: {str(e)}")