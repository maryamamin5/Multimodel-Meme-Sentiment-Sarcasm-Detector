from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import shutil
import os
from typing import Optional
import uvicorn
from model import analyze_meme

app = FastAPI(title="Meme Sentiment Analyzer", description="BERT + ViT Multimodal Analysis")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisResponse(BaseModel):
    sarcasm_probability: float
    sentiment_score: float
    is_sarcastic: bool
    confidence: float

@app.get("/")
def root():
    return {
        "message": "🎭 Meme Sentiment Analyzer API",
        "status": "running",
        "model_loaded": True
    }

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_meme_endpoint(
    image: UploadFile = File(...),
    text: Optional[str] = Form(None)
):
    # Save uploaded image temporarily
    temp_path = f"temp_{image.filename}"
    try:
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        
        # If no text provided, use a default
        if text is None or text.strip() == "":
            text = "Analyzing this meme"
            print("⚠️ No text provided. Please enter text in the frontend for accurate results!")
        
        print(f"📝 Analyzing: '{text}'")
        
        # Analyze using multimodal model
        result = analyze_meme(temp_path, text)
        
        print(f"✅ Result: Sarcasm={result['sarcasm_probability']:.2f}, Sentiment={result['sentiment_score']:.2f}")
        
        return AnalysisResponse(**result)
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )
    finally:
        # Clean up temp file
        if os.path.exists(temp_path):
            os.remove(temp_path)

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    print("🚀 Starting Meme Sentiment Analyzer API...")
    print("📍 Server will run at: http://localhost:8000")
    print("📖 API docs: http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)