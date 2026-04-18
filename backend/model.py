# model.py - Complete Multimodal Sarcasm Detector
import torch
import torch.nn as nn
from transformers import BertTokenizer, BertModel, ViTModel, ViTImageProcessor
from PIL import Image
import numpy as np
import os

class MultimodalSarcasmDetector(nn.Module):
    def __init__(self):
        super().__init__()
        
        print("📚 Loading BERT model...")
        self.bert = BertModel.from_pretrained('bert-base-uncased')
        print("🖼️ Loading ViT model...")
        self.vit = ViTModel.from_pretrained('google/vit-base-patch16-224-in21k')
        
        # Cross-attention fusion layer
        self.cross_attention = nn.MultiheadAttention(
            embed_dim=768, 
            num_heads=8, 
            dropout=0.1,
            batch_first=True
        )
        
        # Classification heads
        self.sarcasm_classifier = nn.Sequential(
            nn.Linear(768, 256),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(256, 2)
        )
        
        self.sentiment_regressor = nn.Sequential(
            nn.Linear(768, 128),
            nn.ReLU(),
            nn.Dropout(0.1),
            nn.Linear(128, 1),
            nn.Tanh()
        )
        
        print("✅ Model ready!")
        
    def forward(self, text_input, pixel_values):
        # Get BERT embeddings
        text_outputs = self.bert(**text_input)
        text_embeds = text_outputs.pooler_output
        
        # Get ViT embeddings  
        image_outputs = self.vit(pixel_values=pixel_values)
        image_embeds = image_outputs.pooler_output
        
        # Reshape for attention
        text_embeds = text_embeds.unsqueeze(1)
        image_embeds = image_embeds.unsqueeze(1)
        
        # Cross-attention: text attends to image
        fused, _ = self.cross_attention(
            query=text_embeds,
            key=image_embeds,
            value=image_embeds
        )
        
        fused = fused.squeeze(1)
        
        # Get predictions
        sarcasm_output = self.sarcasm_classifier(fused)
        sentiment_output = self.sentiment_regressor(fused)
        
        return {
            'sarcasm': torch.softmax(sarcasm_output, dim=-1),
            'sentiment': sentiment_output,
            'fused_embeddings': fused
        }

# Global instances
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print(f"💻 Using device: {device}")

# Load models (this will download on first run - about 1-2GB)
model = MultimodalSarcasmDetector().to(device)
tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
processor = ViTImageProcessor.from_pretrained('google/vit-base-patch16-224-in21k')

def preprocess_meme(image_path, text):
    """Preprocess meme for model input"""
    # Process text
    text_input = tokenizer(
        text,
        padding='max_length',
        truncation=True,
        max_length=128,
        return_tensors='pt'
    )
    
    # Process image
    image = Image.open(image_path).convert('RGB')
    # Resize image to 224x224 (ViT requirement)
    image = image.resize((224, 224))
    pixel_values = processor(image, return_tensors='pt')['pixel_values']
    
    return text_input, pixel_values

def analyze_meme(image_path, text):
    """Run complete analysis on a meme"""
    model.eval()
    text_input, pixel_values = preprocess_meme(image_path, text)
    
    # Move to device
    text_input = {k: v.to(device) for k, v in text_input.items()}
    pixel_values = pixel_values.to(device)
    
    with torch.no_grad():
        results = model(text_input, pixel_values)
    
    sarcasm_prob = results['sarcasm'][0][1].item()
    sentiment = results['sentiment'][0][0].item()
    
    return {
        'sarcasm_probability': sarcasm_prob,
        'sentiment_score': sentiment,
        'is_sarcastic': sarcasm_prob > 0.5,
        'confidence': max(results['sarcasm'][0][0].item(), sarcasm_prob)
    }