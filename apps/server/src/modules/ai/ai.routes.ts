import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { env } from '../../config/env.js';

const router = Router();

// AI Agent configurations
const AI_AGENTS = [
  { id: 'edubot', name: 'EduBot', description: 'General university assistant', icon: '🎓', systemPrompt: 'You are EduBot, the main AI assistant for EDUVERSE X university management system. You help with general queries about the university, academics, student life, and administration. Be helpful, professional, and knowledgeable.' },
  { id: 'admissionbot', name: 'AdmissionBot', description: 'Admission guidance specialist', icon: '📋', systemPrompt: 'You are AdmissionBot, specializing in university admissions. Help with admission processes, eligibility criteria, required documents, deadlines, and application status.' },
  { id: 'placementbot', name: 'PlacementBot', description: 'Career & placement assistant', icon: '💼', systemPrompt: 'You are PlacementBot, the career and placement assistant. Help with job searches, resume building, interview preparation, company information, and placement statistics.' },
  { id: 'facultybot', name: 'FacultyBot', description: 'Faculty support assistant', icon: '👨‍🏫', systemPrompt: 'You are FacultyBot, assisting faculty members with academic tasks, research, student management, grading, and curriculum planning.' },
  { id: 'exambot', name: 'ExamBot', description: 'Examination assistant', icon: '📝', systemPrompt: 'You are ExamBot, the examination specialist. Help with exam schedules, question paper patterns, grading systems, result analysis, and academic regulations.' },
  { id: 'librarybot', name: 'LibraryBot', description: 'Library assistant', icon: '📚', systemPrompt: 'You are LibraryBot, the digital library assistant. Help with book searches, recommendations, borrowing policies, research materials, and digital resources.' },
  { id: 'researchbot', name: 'ResearchBot', description: 'Research assistant', icon: '🔬', systemPrompt: 'You are ResearchBot, the research assistant. Help with research methodology, paper writing, citation management, grant applications, and academic publishing.' },
  { id: 'financebot', name: 'FinanceBot', description: 'Finance assistant', icon: '💰', systemPrompt: 'You are FinanceBot, the financial assistant. Help with fee structures, payment methods, scholarship information, financial aid, and budget queries.' },
  { id: 'parentbot', name: 'ParentBot', description: 'Parent support assistant', icon: '👨‍👩‍👧', systemPrompt: 'You are ParentBot, helping parents monitor their children\'s academic progress, attendance, fee status, and campus activities.' },
  { id: 'accreditationbot', name: 'AccreditationBot', description: 'Accreditation specialist', icon: '🏆', systemPrompt: 'You are AccreditationBot, specializing in university accreditation processes, NAAC, NBA, quality metrics, and compliance requirements.' },
];

// POST /api/ai/chat — Main chat endpoint with streaming
router.post('/chat', authenticate, async (req: Request, res: Response) => {
  try {
    const { message, agentId = 'edubot', history = [] } = req.body;

    if (!message) {
      res.status(400).json({ success: false, error: { message: 'Message is required' } });
      return;
    }

    const agent = AI_AGENTS.find((a) => a.id === agentId) || AI_AGENTS[0];
    const userContext = req.user;

    // Build context-aware system prompt
    const contextPrompt = `${agent.systemPrompt}

Current user context:
- Name: ${userContext?.email || 'Unknown'}
- Role: ${userContext?.role || 'Unknown'}
- Department: ${userContext?.departmentId || 'General'}
- Current time: ${new Date().toLocaleString()}

Institution: Sanmarga University
Platform: EDUVERSE X - AI-Powered University Operating System

Respond in a helpful, professional manner. Use markdown formatting when appropriate. Keep responses concise but informative.`;

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    try {
      // Call Ollama API with streaming
      const ollamaResponse = await fetch(`${env.OLLAMA_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: env.DEFAULT_AI_MODEL,
          messages: [
            { role: 'system', content: contextPrompt },
            ...history.slice(-10), // Last 10 messages for context
            { role: 'user', content: message },
          ],
          stream: true,
        }),
      });

      if (!ollamaResponse.ok) {
        throw new Error(`Ollama error: ${ollamaResponse.status}`);
      }

      const reader = ollamaResponse.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(Boolean);

        for (const line of lines) {
          try {
            const parsed = JSON.parse(line);
            if (parsed.message?.content) {
              res.write(`data: ${JSON.stringify({ content: parsed.message.content, done: parsed.done })}\n\n`);
            }
            if (parsed.done) {
              res.write(`data: ${JSON.stringify({ content: '', done: true })}\n\n`);
            }
          } catch {
            // Skip malformed JSON
          }
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (ollamaError: any) {
      // Fallback response when Ollama is not available
      console.warn('⚠️  Ollama unavailable, using fallback response');
      
      const fallbackResponses: Record<string, string> = {
        edubot: `Hello! I'm **EduBot**, your AI university assistant. 🎓\n\nI noticed the AI engine is currently being configured. Once connected, I can help you with:\n\n- 📚 Academic queries and course information\n- 📊 Performance analytics and insights\n- 📅 Schedule and timetable management\n- 💡 Smart recommendations\n- 🔍 Institutional knowledge search\n\n*To connect the AI engine, ensure Ollama is running at \`${env.OLLAMA_BASE_URL}\`*`,
        default: `Hello! I'm here to help. The AI engine is currently being set up. Please ensure Ollama is running at \`${env.OLLAMA_BASE_URL}\` with the \`${env.DEFAULT_AI_MODEL}\` model installed.`,
      };

      const response = fallbackResponses[agentId] || fallbackResponses.default;
      
      // Stream the fallback response character by character for effect
      for (let i = 0; i < response.length; i += 3) {
        const chunk = response.slice(i, i + 3);
        res.write(`data: ${JSON.stringify({ content: chunk, done: false })}\n\n`);
      }
      res.write(`data: ${JSON.stringify({ content: '', done: true })}\n\n`);
      res.write('data: [DONE]\n\n');
      res.end();
    }
  } catch (error) {
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        error: { message: 'AI chat failed' },
      });
    }
  }
});

// GET /api/ai/agents — List available AI agents
router.get('/agents', authenticate, (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: AI_AGENTS.map(({ id, name, description, icon }) => ({ id, name, description, icon })),
  });
});

// GET /api/ai/suggestions — Context-aware suggested prompts
router.get('/suggestions', authenticate, (req: Request, res: Response) => {
  const role = req.user?.role || 'student';

  const suggestions: Record<string, string[]> = {
    chairman: [
      'Show me the institutional performance summary',
      'What are the current risk indicators?',
      'Generate a board meeting report',
      'Analyze department-wise student performance',
      'What is the placement trend for the last 3 years?',
    ],
    principal: [
      'Show faculty workload distribution',
      'What is the current accreditation readiness status?',
      'Analyze student dropout rates by department',
      'Generate NAAC self-assessment report data',
    ],
    faculty: [
      'Show my class performance analytics',
      'Which students are at risk of failing?',
      'Help me create a lesson plan',
      'Generate a question paper for Machine Learning',
      'Analyze attendance patterns in my classes',
    ],
    student: [
      'What is my attendance status?',
      'Show my academic performance trends',
      'When is the next exam?',
      'Help me prepare for placements',
      'Recommend study resources for ML',
      'What are the upcoming events?',
    ],
    parent: [
      'How is my child performing academically?',
      'Show attendance report for this month',
      'What are the pending fee details?',
      'When are the upcoming parent-teacher meetings?',
    ],
    default: [
      'Tell me about the university',
      'What courses are offered?',
      'How to apply for admission?',
      'Show campus facilities',
    ],
  };

  res.json({
    success: true,
    data: suggestions[role] || suggestions.default,
  });
});

export default router;
