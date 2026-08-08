import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = typeof import.meta?.url === 'string' ? fileURLToPath(import.meta.url) : '';
const __dirname = __filename ? path.dirname(__filename) : process.cwd();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // API Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'CampusConnect' });
  });

  // AI Study Assistant Endpoint
  app.post('/api/ai/study-assistant', async (req, res) => {
    const { question, context } = req.body;
    
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'Question is required' });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          answer: `**Campus AI Tutor Note**: (Running in preview mode)\n\nHere is a structured study breakdown for **"${question}"**:\n\n1. **Key Concept Overview**: Focus on understanding fundamental principles, core formulas, and terminology.\n2. **Step-by-Step Problem Solving**: Work through 2-3 practice problems step by step.\n3. **Campus Study Group**: Consider posting in your course study group on CampusConnect to review solution methods with peers!`,
          source: 'preview'
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are CampusConnect AI Assistant, an empathetic, highly knowledgeable academic tutor for university students. Keep your response concise, clear, encouraging, and formatted nicely in markdown with bullet points.\n\nCourse/Topic Context: ${context || 'University Course Study'}\nStudent Question: ${question}`
      });

      const answer = response.text || "I'm sorry, I couldn't generate a response for that question right now.";
      return res.json({ answer, source: 'gemini' });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      return res.json({
        answer: `**Study Breakdown for "${question}"**:\n\n- Key Definitions & Theorems\n- Practice Problem Steps\n- Common pitfalls to avoid in exams`,
        source: 'fallback'
      });
    }
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: 3000 },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CampusConnect Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
