
from transformers import BertTokenizer, BertModel, ViTModel, ViTImageProcessor
import torch
from PIL import Image

# Load models (downloads once, caches for next time)
tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
bert = BertModel.from_pretrained('bert-base-uncased')
vit = ViTModel.from_pretrained('google/vit-base-patch16-224-in21k')
processor = ViTImageProcessor.from_pretrained('google/vit-base-patch16-224-in21k')

def analyze_meme(image_path, text):
    # Process text with BERT
    inputs = tokenizer(text, return_tensors='pt', truncation=True, max_length=128)
    with torch.no_grad():
        text_features = bert(**inputs).pooler_output
    
    # Process image with ViT
    image = Image.open(image_path)
    inputs = processor(image, return_tensors='pt')
    with torch.no_grad():
        image_features = vit(**inputs).pooler_output
    
    # Combine features (simple average for now)
    combined = (text_features + image_features) / 2
    
    # Simple classifier (you can train this)
    sarcasm_score = torch.sigmoid(combined.mean()).item()
    sentiment_score = torch.tanh(combined.mean()).item()
    
    return {
        "sarcasm_probability": sarcasm_score,
        "sentiment_score": sentiment_score,
        "is_sarcastic": sarcasm_score > 0.5,
        "confidence": abs(sarcasm_score - 0.5) * 2
    }