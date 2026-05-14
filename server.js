const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// Multer 설정 (메모리 저장)
const upload = multer({ storage: multer.memoryStorage() });

// Middleware
app.use(express.json({ limit: '10mb' })); // body size limit 증가
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS 설정
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// 정적 파일 서빙 (Vite 빌드 결과물)
// dist 폴더가 있으면 사용, 없으면 backend/dist 사용
const distPath = path.exists
  ? path.join(__dirname, 'dist')
  : path.join(__dirname, 'backend', 'dist');

app.use(express.static(distPath));

// SPA 라우팅 처리 (index.html로 리다이렉트)
app.get('/', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// 404에 대해 index.html 서빙 (클라이언트 라우팅 지원)
app.get('*', (req, res) => {
  // API 요청은 제외
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(distPath, 'index.html'));
  }
});

// 데이터 저장소 (파일 기반)
const DATA_DIR = path.join(__dirname, 'data');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');

// 데이터 디렉토리 생성
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    console.error('Failed to create data directory:', error);
  }
}

// 데이터 로드
async function loadPosts() {
  try {
    const data = await fs.readFile(POSTS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return {
      sns: [],
      novel: [],
      illustration: [],
      webtoon: []
    };
  }
}

// 데이터 저장
async function savePosts(posts) {
  try {
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));
  } catch (error) {
    console.error('Failed to save posts:', error);
  }
}

// API Routes

// Chat API
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, apiKey } = req.body;

    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const conversationHistory = history
      .map((m) => `${m.role === 'user' ? '사용자' : '어시스턴트'}: ${m.content}`)
      .join('\n');

    const SYSTEM_PROMPT = `당신은 친절한 남성 작가 어시스턴트입니다. 방문자들에게 따뜻하고 친근하게 대화합니다.
작가의 작품과 창작 활동에 대해 이야기하고, 질문에 성실히 답변합니다.
항상 예의 바르고 도움이 되는 방식으로 대화하세요. 한국어로 대화합니다.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${SYSTEM_PROMPT}\n\n이전 대화:\n${conversationHistory}\n\n사용자: ${message}\n\n어시스턴트:`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      return res.status(500).json({ error: 'Gemini API error', details: error });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || '죄송합니다. 응답을 생성할 수 없습니다.';

    res.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Upload API
app.post('/api/upload', upload.array('files'), async (req, res) => {
  try {
    const files = req.files || [];
    
    const convertedImages = [];
    
    for (const file of files) {
      const buffer = file.buffer;
      // Convert to base64 (in production, you'd save to storage and convert to webp)
      const base64 = buffer.toString('base64');
      const mimeType = 'image/webp';
      convertedImages.push(`data:${mimeType};base64,${base64}`);
    }
    
    res.json({ images: convertedImages });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Posts API (간단한 CRUD)
app.get('/api/posts/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const posts = await loadPosts();
    res.json(posts[category] || []);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load posts' });
  }
});

app.post('/api/posts/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { title, content, author, images } = req.body;
    const posts = await loadPosts();

    const newPost = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      content,
      author,
      images: images || [],
      createdAt: new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      comments: []
    };

    if (!posts[category]) posts[category] = [];
    posts[category].push(newPost);
    await savePosts(posts);

    res.json(newPost);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
});

// SPA fallback - Next.js export에서 모든 라우트를 index.html로 리다이렉트
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'dist', 'index.html'));
});

// 서버 시작
async function startServer() {
  await ensureDataDir();
  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
  });
}

startServer().catch(console.error);