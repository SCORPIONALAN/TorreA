import axios from 'axios'

export interface Project {
  id: string
  title: string
  category: string
  description: string
  location: string
  year: string
  area: string
  coverImage: string
  images: string[]
  createdAt?: string
}

export type ProjectInput = Omit<Project, 'id' | 'createdAt'>

function authHeader() {
  const token = localStorage.getItem('admin_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

// ── Auth ────────────────────────────────────────────────────────────────────

export const authApi = {
  login: async (username: string, password: string): Promise<{ token: string }> => {
    const { data } = await axios.post('/api/auth/login', { username, password })
    return data
  },
}

// ── Projects ────────────────────────────────────────────────────────────────

export const projectsApi = {
  getAll: async (): Promise<Project[]> => {
    const { data } = await axios.get('/api/projects')
    return data
  },

  getOne: async (id: string): Promise<Project> => {
    const { data } = await axios.get(`/api/projects/${id}`)
    return data
  },

  create: async (project: ProjectInput): Promise<Project> => {
    const { data } = await axios.post('/api/projects', project, {
      headers: authHeader(),
    })
    return data
  },

  update: async (id: string, project: Partial<ProjectInput>): Promise<Project> => {
    const { data } = await axios.put(`/api/projects/${id}`, project, {
      headers: authHeader(),
    })
    return data
  },

  remove: async (id: string): Promise<void> => {
    await axios.delete(`/api/projects/${id}`, { headers: authHeader() })
  },
}

// ── Upload ──────────────────────────────────────────────────────────────────

export const uploadApi = {
  images: async (files: File[]): Promise<string[]> => {
    const formData = new FormData()
    files.forEach(f => formData.append('images', f))
    const { data } = await axios.post('/api/upload', formData, {
      headers: {
        ...authHeader(),
        'Content-Type': 'multipart/form-data',
      },
    })
    return data.urls as string[]
  },
}

// ── Contact ─────────────────────────────────────────────────────────────────

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
}

export const contactApi = {
  send: async (payload: ContactPayload): Promise<void> => {
    await axios.post('/api/contact', payload)
  },
}
