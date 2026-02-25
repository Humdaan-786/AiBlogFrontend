import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createArticle, updateArticle, getArticle, aiImprove, aiSummarize, aiSuggestTags } from '../services/api'
import toast from 'react-hot-toast'
import './CreateEditPage.css'

const CATEGORIES = ['TECH', 'AI', 'BACKEND', 'FRONTEND', 'DEVOPS', 'DATABASE', 'CLOUD', 'SECURITY', 'MOBILE', 'OTHER']

export default function CreateEditArticlePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEdit = Boolean(id)

    const [form, setForm] = useState({ title: '', content: '', category: 'TECH', tags: '' })
    const [loading, setLoading] = useState(false)
    const [aiLoading, setAiLoading] = useState('')
    const [loadingArticle, setLoadingArticle] = useState(isEdit)

    useEffect(() => {
        if (!isEdit) return
        getArticle(id)
            .then(({ data }) => setForm({
                title: data.title,
                content: data.content,
                category: data.category,
                tags: data.tags?.join(', ') || ''
            }))
            .catch(() => { toast.error('Could not load article'); navigate('/') })
            .finally(() => setLoadingArticle(false))
    }, [id, isEdit, navigate])

    const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const submit = async e => {
        e.preventDefault()
        setLoading(true)
        const payload = {
            title: form.title,
            content: form.content,
            category: form.category,
            tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
        }
        try {
            if (isEdit) {
                await updateArticle(id, payload)
                toast.success('Article updated!')
                navigate(`/articles/${id}`)
            } else {
                const { data } = await createArticle(payload)
                toast.success('Article published! 🎉')
                navigate(`/articles/${data.id}`)
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to save article')
        } finally {
            setLoading(false)
        }
    }

    // ─── AI Helpers ───────────────────────────────────────────────
    const runAi = async (action, apiFn) => {
        if (!form.content.trim()) { toast.error('Write some content first'); return }
        setAiLoading(action)
        try {
            const { data } = await apiFn(form.content)
            if (action === 'IMPROVE') {
                setForm(f => ({ ...f, content: data.result }))
                toast.success('Content improved by AI ✨')
            } else if (action === 'SUMMARIZE') {
                toast.success('Summary generated — check Article Detail after saving')
            } else if (action === 'TAGS') {
                const newTags = data.suggestedTags?.join(', ') || ''
                setForm(f => ({ ...f, tags: newTags }))
                toast.success('Tags suggested by AI 🏷️')
            }
        } catch {
            toast.error('AI request failed')
        } finally {
            setAiLoading('')
        }
    }

    if (loadingArticle) return <div className="spinner" style={{ marginTop: '120px' }} />

    return (
        <div className="create-page page">
            <div className="container">
                <div className="create-layout">
                    <div className="create-header fade-in">
                        <h1>{isEdit ? 'Edit Article' : 'New Article'}</h1>
                        <p>{isEdit ? 'Update your article below' : 'Share your knowledge with the world'}</p>
                    </div>

                    {/* AI Toolbar */}
                    <div className="ai-toolbar card fade-in">
                        <div className="ai-toolbar-label">
                            <span className="ai-badge">✨ AI Assistant</span>
                            <span>Use AI to enhance your article</span>
                        </div>
                        <div className="ai-buttons">
                            <button
                                id="ai-improve-btn"
                                className="btn btn-ai btn-sm"
                                onClick={() => runAi('IMPROVE', aiImprove)}
                                disabled={!!aiLoading}
                            >
                                {aiLoading === 'IMPROVE' ? '⏳ Improving…' : '✍️ Improve with AI'}
                            </button>
                            <button
                                id="ai-summarize-btn"
                                className="btn btn-ai btn-sm"
                                onClick={() => runAi('SUMMARIZE', aiSummarize)}
                                disabled={!!aiLoading}
                            >
                                {aiLoading === 'SUMMARIZE' ? '⏳ Summarizing…' : '📝 Generate Summary'}
                            </button>
                            <button
                                id="ai-tags-btn"
                                className="btn btn-ai btn-sm"
                                onClick={() => runAi('TAGS', aiSuggestTags)}
                                disabled={!!aiLoading}
                            >
                                {aiLoading === 'TAGS' ? '⏳ Thinking…' : '🏷️ Suggest Tags'}
                            </button>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="create-form card fade-in">
                        <div className="form-group">
                            <label className="form-label">Title *</label>
                            <input
                                id="article-title"
                                type="text" name="title" required
                                className="form-input"
                                placeholder="Give your article a great title…"
                                value={form.title} onChange={handle}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group" style={{ flex: 1 }}>
                                <label className="form-label">Category *</label>
                                <select
                                    id="article-category"
                                    name="category"
                                    className="form-input form-select"
                                    value={form.category} onChange={handle}
                                >
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="form-group" style={{ flex: 2 }}>
                                <label className="form-label">Tags (comma-separated)</label>
                                <input
                                    id="article-tags"
                                    type="text" name="tags"
                                    className="form-input"
                                    placeholder="java, spring-boot, tutorial"
                                    value={form.tags} onChange={handle}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Content *</label>
                            <textarea
                                id="article-content"
                                name="content" required
                                className="form-input content-editor"
                                placeholder="Write your article here… (Markdown supported)"
                                value={form.content} onChange={handle}
                                rows={20}
                            />
                        </div>

                        <div className="form-actions">
                            <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
                                Cancel
                            </button>
                            <button
                                id="article-submit"
                                type="submit" className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Saving…' : isEdit ? 'Update Article' : 'Publish Article'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
