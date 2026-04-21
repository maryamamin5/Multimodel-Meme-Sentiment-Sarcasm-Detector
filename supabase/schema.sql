-- Create memes table
CREATE TABLE IF NOT EXISTS memes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  text_content TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  user_id UUID
);

-- Create analyses table
CREATE TABLE IF NOT EXISTS analyses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  meme_id UUID REFERENCES memes(id) ON DELETE CASCADE,
  sarcasm_score FLOAT,
  sentiment_score FLOAT,
  confidence FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create storage bucket for memes
INSERT INTO storage.buckets (id, name, public) 
VALUES ('memes', 'memes', true)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS (optional, for later)
-- ALTER TABLE memes ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;