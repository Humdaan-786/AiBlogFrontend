import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getMyArticles } from '../services/api'
import { useAuth } from '../context/AuthContext'
import ArticleCard from '../components/ArticleCard'
import './DashboardPage.css'

export default function DashboardPage() {
    const { user } = useAuth()
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getMyArticles()
            .then(({ data }) => setArticles(data))
            .catch(() => setArticles([]))
            .finally(() => setLoading(false))
    }, [])

    const handleDelete = id => setArticles(prev => prev.filter(a => a.id !== id))

    return (
        <div className="page">
            <div className="container">
                <div className="dashboard-header fade-in">
                    <div>
                        <h1>My Articles</h1>
                        <p>Welcome back, <strong>{user?.username}</strong> — manage your articles here</p>
                    </div>
                    <Link to="/articles/new" className="btn btn-primary">
                        + New Article
                    </Link>
                </div>

                {/* Stats row */}
                <div className="dashboard-stats fade-in">
                    <div className="stat-card card">
                        <span className="stat-number">{articles.length}</span>
                        <span className="stat-label">Total Articles</span>
                    </div>
                    <div className="stat-card card">
                        <span className="stat-number">{user?.email}</span>
                        <span className="stat-label">Email</span>
                    </div>
                </div>

                {/* Articles */}
                {loading ? (
                    <div className="spinner" />
                ) : articles.length === 0 ? (
                    <div className="empty-state fade-in">
                        <h3>No articles yet</h3>
                        <p>Start sharing your knowledge with the world!</p>
                        <Link to="/articles/new" className="btn btn-primary" style={{ marginTop: '16px' }}>
                            Write your first article
                        </Link>
                    </div>
                ) : (
                    <div className="articles-grid fade-in">
                        {articles.map(a => (
                            <ArticleCard key={a.id} article={a} onDelete={handleDelete} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
