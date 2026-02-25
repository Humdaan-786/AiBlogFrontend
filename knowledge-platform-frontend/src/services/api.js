import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' }
})

// Attach JWT to every request automatically
api.interceptors.request.use(config => {
    const token = localStorage.getItem('kp_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// ─── Auth ──────────────────────────────────────────────────
export const signup = data => api.post('/auth/signup', data)
export const login = data => api.post('/auth/login', data)
export const logout = () => api.post('/auth/logout')

// ─── Articles ──────────────────────────────────────────────
export const getArticles = (keyword, category) =>
    api.get('/articles', { params: { keyword, category } })
export const getArticle = id => api.get(`/articles/${id}`)
export const getMyArticles = () => api.get('/articles/my')
export const createArticle = data => api.post('/articles', data)
export const updateArticle = (id, data) => api.put(`/articles/${id}`, data)
export const deleteArticle = id => api.delete(`/articles/${id}`)

// ─── AI ────────────────────────────────────────────────────
export const aiImprove = content => api.post('/ai/improve', { content })
export const aiSummarize = content => api.post('/ai/summarize', { content })
export const aiSuggestTags = content => api.post('/ai/suggest-tags', { content })

export default api
