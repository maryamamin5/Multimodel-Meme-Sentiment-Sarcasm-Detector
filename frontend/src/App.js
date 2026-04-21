// frontend/src/App.js - SIMPLE WORKING VERSION
import { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ResultsDisplay } from './components/ResultsDisplay';
import './App.css';

function App() {
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  
  return (
    <div className="app">
      <header>
        <h1>🎭 Meme Sentiment Analyzer</h1>
      </header>
      
      <main>
        <section>
          <h2>Upload Meme</h2>
          <ImageUpload onAnalysisComplete={setCurrentAnalysis} />
        </section>
        
        {currentAnalysis && (
          <section>
            <h2>Analysis Results</h2>
            <ResultsDisplay analysis={currentAnalysis} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;