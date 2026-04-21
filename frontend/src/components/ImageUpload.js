import { useState } from 'react';

export function ImageUpload({ onAnalysisComplete }) {
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [textInput, setTextInput] = useState('');
  
  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    setImagePreview(URL.createObjectURL(file));
    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('text', textInput || 'Analyzing this meme');
      
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData
      });
      
      const analysis = await response.json();
      onAnalysisComplete(analysis);
      
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setUploading(false);
    }
  };
  
  return (
    <div style={{ padding: '20px', border: '2px dashed #ccc', borderRadius: '10px' }}>
      <textarea
        placeholder="Enter the text from the meme (e.g., 'What a beautiful day')"
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
        rows="3"
        style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
      />
      <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
      {imagePreview && <img src={imagePreview} alt="Preview" style={{ maxWidth: '200px', marginTop: '10px' }} />}
      {uploading && <p>Analyzing...</p>}
    </div>
  );
}