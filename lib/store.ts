import { create } from 'zustand'
import { persist } from 'zustand/middleware'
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
  addSnsPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => void
  deleteSnsPost: (id: string) => void
  addSnsComment: (postId: string, author: string, content: string) => void

  // Novel Posts
  novelPosts: Post[]
  addNovelPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => void
  deleteNovelPost: (id: string) => void
  addNovelComment: (postId: string, author: string, content: string) => void

  // Illustration Posts
  illustrationPosts: Post[]
  addIllustrationPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => void
  deleteIllustrationPost: (id: string) => void
  addIllustrationComment: (postId: string, author: string, content: string) => void

  // Webtoon Posts
  webtoonPosts: Post[]
  addWebtoonPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments'>) => void
  deleteWebtoonPost: (id: string) => void
  addWebtoonComment: (postId: string, author: string, content: string) => void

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

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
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
      addSnsPost: (post) =>
        set((state) => ({
          snsPosts: [
            {
              ...post,
              id: generateId(),
              createdAt: formatDate(),
              comments: [],
            },
            ...state.snsPosts,
          ],
        })),
      deleteSnsPost: (id) =>
        set((state) => ({
          snsPosts: state.snsPosts.filter((p) => p.id !== id),
        })),
      addSnsComment: (postId, author, content) =>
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
        })),

      // Novel Posts
      novelPosts: [],
      addNovelPost: (post) =>
        set((state) => ({
          novelPosts: [
            {
              ...post,
              id: generateId(),
              createdAt: formatDate(),
              comments: [],
            },
            ...state.novelPosts,
          ],
        })),
      deleteNovelPost: (id) =>
        set((state) => ({
          novelPosts: state.novelPosts.filter((p) => p.id !== id),
        })),
      addNovelComment: (postId, author, content) =>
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
        })),

      // Illustration Posts
      illustrationPosts: [],
      addIllustrationPost: (post) =>
        set((state) => ({
          illustrationPosts: [
            {
              ...post,
              id: generateId(),
              createdAt: formatDate(),
              comments: [],
            },
            ...state.illustrationPosts,
          ],
        })),
      deleteIllustrationPost: (id) =>
        set((state) => ({
          illustrationPosts: state.illustrationPosts.filter((p) => p.id !== id),
        })),
      addIllustrationComment: (postId, author, content) =>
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
        })),

      // Webtoon Posts
      webtoonPosts: [],
      addWebtoonPost: (post) =>
        set((state) => ({
          webtoonPosts: [
            {
              ...post,
              id: generateId(),
              createdAt: formatDate(),
              comments: [],
            },
            ...state.webtoonPosts,
          ],
        })),
      deleteWebtoonPost: (id) =>
        set((state) => ({
          webtoonPosts: state.webtoonPosts.filter((p) => p.id !== id),
        })),
      addWebtoonComment: (postId, author, content) =>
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
        })),

      // Gemini API Key
      geminiApiKey: '',
      setGeminiApiKey: (key) => set({ geminiApiKey: key }),
    }),
    {
      name: 'writer-portfolio-storage',
    }
  )
)
