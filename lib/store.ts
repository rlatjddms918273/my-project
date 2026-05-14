import { create } from 'zustand'
import type { Post, Comment } from '@/components/post-modal'

interface Profile {
  image: string
  bio: string
}

interface AppState {
  // Profile
  profile: Profile
  setProfile: (profile: Partial<Profile>) => void

  // SNS Posts
  snsPosts: Post[]
  setSnsPosts: (posts: Post[]) => void
  loadSnsPosts: () => Promise<void>
  addSnsPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => Promise<void>
  deleteSnsPost: (id: string) => Promise<void>
  addSnsComment: (postId: string, author: string, content: string) => Promise<void>

  // Novel Posts
  novelPosts: Post[]
  setNovelPosts: (posts: Post[]) => void
  loadNovelPosts: () => Promise<void>
  addNovelPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => Promise<void>
  deleteNovelPost: (id: string) => Promise<void>
  addNovelComment: (postId: string, author: string, content: string) => Promise<void>

  // Illustration Posts
  illustrationPosts: Post[]
  setIllustrationPosts: (posts: Post[]) => void
  loadIllustrationPosts: () => Promise<void>
  addIllustrationPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => Promise<void>
  deleteIllustrationPost: (id: string) => Promise<void>
  addIllustrationComment: (postId: string, author: string, content: string) => Promise<void>

  // Webtoon Posts
  webtoonPosts: Post[]
  setWebtoonPosts: (posts: Post[]) => void
  loadWebtoonPosts: () => Promise<void>
  addWebtoonPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => Promise<void>
  deleteWebtoonPost: (id: string) => Promise<void>
  addWebtoonComment: (postId: string, author: string, content: string) => Promise<void>

  // Gemini API Key
  geminiApiKey: string
  setGeminiApiKey: (key: string) => void
}

const generateId = () => Math.random().toString(36).substring(2, 9)
const formatDate = () => new Date().toLocaleDateString('ko-KR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})

export const useAppStore = create<AppState>()((set, get) => ({
  // Profile
  profile: {
    image: '',
    bio: '',
  },
  setProfile: (newProfile) =>
    set((state) => ({
      profile: { ...state.profile, ...newProfile },
    })),

  // SNS Posts
  snsPosts: [],
  setSnsPosts: (posts) => set({ snsPosts: posts }),
  loadSnsPosts: async () => {
    try {
      const response = await fetch('/api/posts/sns');
      const posts = await response.json();
      set({ snsPosts: posts });
    } catch (error) {
      console.error('Failed to load SNS posts:', error);
    }
  },
  addSnsPost: async (post) => {
    try {
      const response = await fetch('/api/posts/sns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      const newPost = await response.json();
      set((state) => ({ snsPosts: [newPost, ...state.snsPosts] }));
    } catch (error) {
      console.error('Failed to add SNS post:', error);
    }
  },
  deleteSnsPost: async (id) => {
    set((state) => ({
      snsPosts: state.snsPosts.filter((p) => p.id !== id),
    }));
  },
  addSnsComment: async (postId, author, content) => {
    set((state) => ({
      snsPosts: state.snsPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: generateId(),
                  author,
                  content,
                  createdAt: formatDate(),
                },
              ],
            }
          : p
      ),
    }));
  },

  // Novel Posts
  novelPosts: [],
  setNovelPosts: (posts) => set({ novelPosts: posts }),
  loadNovelPosts: async () => {
    try {
      const response = await fetch('/api/posts/novel');
      const posts = await response.json();
      set({ novelPosts: posts });
    } catch (error) {
      console.error('Failed to load novel posts:', error);
    }
  },
  addNovelPost: async (post) => {
    try {
      const response = await fetch('/api/posts/novel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      const newPost = await response.json();
      set((state) => ({ novelPosts: [newPost, ...state.novelPosts] }));
    } catch (error) {
      console.error('Failed to add novel post:', error);
    }
  },
  deleteNovelPost: async (id) => {
    set((state) => ({
      novelPosts: state.novelPosts.filter((p) => p.id !== id),
    }));
  },
  addNovelComment: async (postId, author, content) => {
    set((state) => ({
      novelPosts: state.novelPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: generateId(),
                  author,
                  content,
                  createdAt: formatDate(),
                },
              ],
            }
          : p
      ),
    }));
  },

  // Illustration Posts
  illustrationPosts: [],
  setIllustrationPosts: (posts) => set({ illustrationPosts: posts }),
  loadIllustrationPosts: async () => {
    try {
      const response = await fetch('/api/posts/illustration');
      const posts = await response.json();
      set({ illustrationPosts: posts });
    } catch (error) {
      console.error('Failed to load illustration posts:', error);
    }
  },
  addIllustrationPost: async (post) => {
    try {
      const response = await fetch('/api/posts/illustration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      const newPost = await response.json();
      set((state) => ({ illustrationPosts: [newPost, ...state.illustrationPosts] }));
    } catch (error) {
      console.error('Failed to add illustration post:', error);
    }
  },
  deleteIllustrationPost: async (id) => {
    set((state) => ({
      illustrationPosts: state.illustrationPosts.filter((p) => p.id !== id),
    }));
  },
  addIllustrationComment: async (postId, author, content) => {
    set((state) => ({
      illustrationPosts: state.illustrationPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: generateId(),
                  author,
                  content,
                  createdAt: formatDate(),
                },
              ],
            }
          : p
      ),
    }));
  },

  // Webtoon Posts
  webtoonPosts: [],
  setWebtoonPosts: (posts) => set({ webtoonPosts: posts }),
  loadWebtoonPosts: async () => {
    try {
      const response = await fetch('/api/posts/webtoon');
      const posts = await response.json();
      set({ webtoonPosts: posts });
    } catch (error) {
      console.error('Failed to load webtoon posts:', error);
    }
  },
  addWebtoonPost: async (post) => {
    try {
      const response = await fetch('/api/posts/webtoon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      const newPost = await response.json();
      set((state) => ({ webtoonPosts: [newPost, ...state.webtoonPosts] }));
    } catch (error) {
      console.error('Failed to add webtoon post:', error);
    }
  },
  deleteWebtoonPost: async (id) => {
    set((state) => ({
      webtoonPosts: state.webtoonPosts.filter((p) => p.id !== id),
    }));
  },
  addWebtoonComment: async (postId, author, content) => {
    set((state) => ({
      webtoonPosts: state.webtoonPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: generateId(),
                  author,
                  content,
                  createdAt: formatDate(),
                },
              ],
            }
          : p
      ),
    }));
  },

  // Gemini API Key
  geminiApiKey: '',
  setGeminiApiKey: (key) => set({ geminiApiKey: key }),
}))