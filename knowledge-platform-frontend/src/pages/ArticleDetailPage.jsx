import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getArticle, deleteArticle } from '../services/api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './ArticleDetailPage.css'

const CATEGORY_COLORS = {
    AI: '#00d4aa', TECH: '#6c63ff', BACKEND: '#ffb347', FRONTEND: '#ff5a6e',
    DEVOPS: '#64b5f6', DATABASE: '#a78bfa', CLOUD: '#38bdf8',
    SECURITY: '#f59e0b', MOBILE: '#ec4899', OTHER: '#8892a4'
}

export default function ArticleDetailPage() {
    const { id } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()
    const [article, setArticle] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getArticle(id)
            .then(({ data }) => setArticle(data))
            .catch(() => { toast.error('Article not found'); navigate('/') })
            .finally(() => setLoading(false))
    }, [id, navigate])

    const handleDelete = async () => {
        if (!window.confirm('Delete this article?')) return
        try {
            await deleteArticle(id)
            toast.success('Article deleted')
            navigate('/')
        } catch {
            toast.error('Failed to delete article')
        }
    }

    if (loading) return <div className="spinner" style={{ marginTop: '120px' }} />
    if (!article) return null

    const isOwner = user?.userId === article.authorId
    const color = CATEGORY_COLORS[article.category] || '#8892a4'
    const date = new Date(article.createdAt).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    })

    return (
        <div className="detail-page page">
            <div className="container">
                <div className="detail-layout">
                    <article className="detail-article fade-in">
                        {/* Breadcrumb */}
                        <nav className="breadcrumb">
                            <Link to="/">Home</Link>
                            <span>›</span>
                            <span>{article.category}</span>
                        </nav>

                        {/* Header */}
                        <header className="detail-header">
                            <span className="badge" style={{ color, borderColor: color }}>{article.category}</span>
                            <h1 className="detail-title">{article.title}</h1>

                            <div className="detail-meta">
                                <div className="meta-author">
                                    <span className="meta-avatar">{article.authorUsername?.[0]?.toUpperCase()}</span>
                                    <div>
                                        <strong>{article.authorUsername}</strong>
                                        <span className="meta-date">Published {date}</span>
                                    </div>
                                </div>

                                {isOwner && (
                                    <div className="detail-actions">
                                        <Link to={`/articles/${id}/edit`} className="btn btn-outline btn-sm">Edit</Link>
                                        <button className="btn btn-danger btn-sm" onClick={handleDelete}>Delete</button>
                                    </div>
                                )}
                            </div>
                        </header>

                        {/* Summary */}
                        {article.summary && (
                            <div className="detail-summary">
                                <span className="summary-label">✨ AI Summary</span>
                                <p>{article.summary}</p>
                            </div>
                        )}

                        {/* Content */}
                        <div className="detail-content">
                            {article.content?.split('\n').map((para, i) =>
                                para.trim() ? <p key={i}>{para}</p> : <br key={i} />
                            )}
                        </div>

                        {/* Tags */}
                        {article.tags?.length > 0 && (
                            <div className="detail-tags">
                                <span className="tags-label">Tags</span>
                                <div className="tags-list">
                                    {article.tags.map(tag => (
                                        <span key={tag} className="tag">#{tag}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Footer */}
                        <div className="detail-footer">
                            <span className="meta-date">
                                Last updated: {new Date(article.updatedAt).toLocaleDateString('en-US', {
                                    year: 'numeric', month: 'long', day: 'numeric'
                                })}
                            </span>
                            <Link to="/" className="btn btn-ghost">← Back to articles</Link>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    )
}
