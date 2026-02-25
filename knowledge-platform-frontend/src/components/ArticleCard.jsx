import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { deleteArticle } from '../services/api'
import toast from 'react-hot-toast'
import './ArticleCard.css'

const CATEGORY_COLORS = {
    AI: '#00d4aa', TECH: '#6c63ff', BACKEND: '#ffb347', FRONTEND: '#ff5a6e',
    DEVOPS: '#64b5f6', DATABASE: '#a78bfa', CLOUD: '#38bdf8',
    SECURITY: '#f59e0b', MOBILE: '#ec4899', OTHER: '#8892a4'
}

export default function ArticleCard({ article, onDelete }) {
    const { user } = useAuth()
    const isOwner = user?.userId === article.authorId

    const handleDelete = async () => {
        if (!window.confirm('Delete this article?')) return
        try {
            await deleteArticle(article.id)
            toast.success('Article deleted')
            onDelete?.(article.id)
        } catch {
            toast.error('Failed to delete article')
        }
    }

    const color = CATEGORY_COLORS[article.category] || '#8892a4'
    const excerpt = article.summary || article.content?.substring(0, 140) + '...'
    const date = article.createdAt
        ? new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : ''

    return (
        <article className="article-card card fade-in">
            <div className="article-card-header">
                <span className="badge" style={{ color, borderColor: color }}>{article.category}</span>
                <span className="article-date">{date}</span>
            </div>

            <Link to={`/articles/${article.id}`} className="article-title">
                <h3>{article.title}</h3>
            </Link>

            <p className="article-excerpt">{excerpt}</p>

            {article.tags?.length > 0 && (
                <div className="article-tags">
                    {article.tags.slice(0, 4).map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                    ))}
                </div>
            )}

            <div className="article-footer">
                <span className="article-author">
                    <span className="author-dot">●</span> {article.authorUsername}
                </span>

                {isOwner && (
                    <div className="article-actions">
                        <Link to={`/articles/${article.id}/edit`} className="btn btn-ghost btn-sm">Edit</Link>
                        <button className="btn btn-danger btn-sm" onClick={handleDelete}>Delete</button>
                    </div>
                )}
            </div>
        </article>
    )
}
