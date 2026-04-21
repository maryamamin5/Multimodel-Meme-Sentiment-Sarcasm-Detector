import { useState } from 'react';

export function ResultsDisplay({ analysis }) {
  const [showDetails, setShowDetails] = useState(false);

  // ✅ SAFETY CHECK - If no analysis yet, show nothing
  if (!analysis) {
    return null;
  }

  // ✅ SAFETY CHECK - Make sure values exist
  const sarcasmPercent = analysis.sarcasm_probability ? (analysis.sarcasm_probability * 100).toFixed(1) : '0';
  const sentimentValue = analysis.sentiment_score !== undefined ? analysis.sentiment_score : 0;

  // Get interpretation
  const getSarcasmLevel = () => {
    const prob = analysis.sarcasm_probability || 0;
    if (prob > 0.7) return { level: "EXTREME", emoji: "🤯🔥", color: "#ef4444", message: "This is HEAVILY sarcastic! They definitely don't mean what they said." };
    if (prob > 0.5) return { level: "MODERATE", emoji: "😏", color: "#f59e0b", message: "Mild sarcasm detected. There's some irony here." };
    if (prob > 0.3) return { level: "LOW", emoji: "🤔", color: "#eab308", message: "Slightly sarcastic or just joking." };
    return { level: "NONE", emoji: "😊", color: "#10b981", message: "This seems genuine. They mean what they say." };
  };

  const getSentimentMessage = () => {
    const val = sentimentValue;
    if (val > 0.5) return { emoji: "😍🎉", text: "Very Positive!", color: "#10b981" };
    if (val > 0.2) return { emoji: "🙂", text: "Positive", color: "#34d399" };
    if (val > -0.2) return { emoji: "😐", text: "Neutral", color: "#fbbf24" };
    if (val > -0.5) return { emoji: "🙁", text: "Negative", color: "#f97316" };
    return { emoji: "😤💢", text: "Very Negative!", color: "#ef4444" };
  };

  const sarcasmInfo = getSarcasmLevel();
  const sentimentInfo = getSentimentMessage();

  // Generate advice
  const getAdvice = () => {
    const isSarcastic = analysis.is_sarcastic || false;
    if (isSarcastic && sentimentValue < 0) {
      return "💡 This meme is using sarcasm to express frustration or annoyance.";
    }
    if (isSarcastic && sentimentValue > 0) {
      return "💡 Positive sarcasm! They're joking in a friendly way.";
    }
    if (!isSarcastic && sentimentValue > 0) {
      return "💡 Genuinely positive message. They mean what they say!";
    }
    return "💡 Try memes with contrast between text and image for stronger sarcasm!";
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      {/* Main Results Card */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '24px',
        padding: '30px',
        color: 'white',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h2 style={{ margin: '0 0 20px 0', fontSize: '28px' }}>🎭 Analysis Complete!</h2>

        {/* Sarcasm Meter */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span>😇 Genuine</span>
            <span style={{ fontWeight: 'bold' }}>
              {sarcasmInfo.emoji} {sarcasmInfo.level} SARCASM {sarcasmInfo.emoji}
            </span>
            <span>🔥 Sarcastic</span>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '30px',
            height: '30px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${sarcasmPercent}%`,
              background: sarcasmInfo.color,
              height: '100%',
              borderRadius: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: '10px',
              fontWeight: 'bold',
              transition: 'width 1s ease'
            }}>
              {sarcasmPercent}%
            </div>
          </div>
          <p style={{ marginTop: '15px', fontSize: '18px' }}>
            {sarcasmInfo.message}
          </p>
        </div>

        {/* Sentiment Display */}
        <div style={{
          background: 'rgba(255,255,255,0.15)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '48px' }}>{sentimentInfo.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>😢 Negative</span>
                <span>😊 Positive</span>
              </div>
              <div style={{
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '20px',
                height: '12px',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  left: `${(sentimentValue + 1) * 50}%`,
                  width: '20px',
                  height: '20px',
                  background: sentimentInfo.color,
                  borderRadius: '50%',
                  top: '-4px',
                  transform: 'translateX(-50%)',
                  border: '3px solid white',
                  boxShadow: '0 0 10px rgba(0,0,0,0.3)'
                }} />
              </div>
              <p style={{ marginTop: '10px', fontSize: '20px', fontWeight: 'bold' }}>
                {sentimentInfo.text} ({sentimentValue > 0 ? '+' : ''}{sentimentValue.toFixed(2)})
              </p>
            </div>
          </div>
        </div>

        {/* Verdict Badge */}
        <div style={{
          textAlign: 'center',
          padding: '15px',
          background: analysis.is_sarcastic ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)',
          borderRadius: '16px',
          marginBottom: '15px'
        }}>
          <span style={{ fontSize: '24px', fontWeight: 'bold' }}>
            {analysis.is_sarcastic ? '🔥 SARCASTIC DETECTED! 🔥' : '✅ GENUINE STATEMENT ✅'}
          </span>
        </div>

        {/* Advice */}
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '12px',
          padding: '12px',
          fontSize: '14px'
        }}>
          {getAdvice()}
        </div>

        {/* Show Details Button */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          style={{
            marginTop: '20px',
            background: 'rgba(255,255,255,0.2)',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '30px',
            color: 'white',
            cursor: 'pointer',
            width: '100%',
            fontSize: '14px'
          }}
        >
          {showDetails ? 'Hide Details 🔽' : 'Show Technical Details 🔼'}
        </button>

        {showDetails && (
          <div style={{
            marginTop: '15px',
            padding: '15px',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '12px',
            fontSize: '12px',
            fontFamily: 'monospace'
          }}>
            <p>📊 Sarcasm Score: {(analysis.sarcasm_probability * 100).toFixed(1)}%</p>
            <p>💭 Sentiment Score: {analysis.sentiment_score?.toFixed(4) || 'N/A'}</p>
            <p>🎯 Confidence: {analysis.confidence ? (analysis.confidence * 100).toFixed(1) : 'N/A'}%</p>
            {analysis.analysis_details && (
              <>
                <p>🔬 Text Sarcasm Raw: {(analysis.analysis_details.text_sarcasm_raw * 100).toFixed(1)}%</p>
                <p>🖼️ Image Negative Score: {(analysis.analysis_details.image_negative_score * 100).toFixed(1)}%</p>
                <p>⚡ Meme Rules Boost: {(analysis.analysis_details.meme_rules_boost * 100).toFixed(1)}%</p>
              </>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}