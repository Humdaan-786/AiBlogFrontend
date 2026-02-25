import { useState, useEffect, useCallback } from 'react'
import { getArticles } from '../services/api'
import ArticleCard from '../components/ArticleCard'
import './HomePage.css'

const CATEGORIES = ['ALL', 'AI', 'TECH', 'BACKEND', 'FRONTEND', 'DEVOPS', 'DATABASE', 'CLOUD', 'SECURITY', 'MOBILE', 'OTHER']

export default function HomePage() {
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)
    const [keyword, setKeyword] = useState('')
    const [category, setCategory] = useState('ALL')
    const [searchInput, setSearchInput] = useState('')

    const fetchArticles = useCallback(async () => {
        setLoading(true)
        try {
            const { data } = await getArticles(keyword || null, category === 'ALL' ? null : category)
            setArticles(data)
        } catch {
            setArticles([])
        } finally {
            setLoading(false)
        }
    }, [keyword, category])

    useEffect(() => { fetchArticles() }, [fetchArticles])

    const handleSearch = e => {
        e.preventDefault()
        setKeyword(searchInput.trim())
    }

    const handleDelete = id => setArticles(prev => prev.filter(a => a.id !== id))

    return (
        <div className="home-page page">
            <div className="container">
                {/* Hero */}
                <div className="home-hero fade-in">
                    <h1 className="hero-title">
                        Discover <span className="gradient-text">Knowledge</span>
                        <br />Powered by AI
                    </h1>
                    <p className="hero-sub">
                        Read, write, and share technical articles — with AI assistance to help you write better.
                    </p>

                    <form onSubmit={handleSearch} className="search-form">
                        <div className="search-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                id="search-input"
                                type="text"
                                className="form-input search-input"
                                placeholder="Search articles, tags, content…"
                                value={searchInput}
                                onChange={e => setSearchInput(e.target.value)}
                            />
                            <button id="search-btn" type="submit" className="btn btn-primary">Search</button>
                        </div>
                    </form>
                </div>

                {/* Category filters */}
                <div className="category-filters fade-in">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            className={`cat-btn ${category === cat ? 'active' : ''}`}
                            onClick={() => setCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Results count */}
                {!loading && (
                    <p className="results-count fade-in">
                        {articles.length} article{articles.length !== 1 ? 's' : ''}
                        {keyword ? ` for "${keyword}"` : ''}
                        {category !== 'ALL' ? ` in ${category}` : ''}
                    </p>
                )}

                {/* Articles grid */}
                {loading ? (
                    <div className="spinner" />
                ) : articles.length === 0 ? (
                    <div className="empty-state">
                        <h3>No articles found</h3>
                        <p>Try a different search or be the first to write about this topic!</p>
                    </div>
                ) : (
                    <div className="articles-grid">
                        {articles.map(a => (
                            <ArticleCard key={a.id} article={a} onDelete={handleDelete} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
