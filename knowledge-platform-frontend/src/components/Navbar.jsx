import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { logout } from '../services/api'
import toast from 'react-hot-toast'
import './Navbar.css'

export default function Navbar() {
    const { user, isLoggedIn, clearAuth } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const handleLogout = async () => {
        try { await logout() } catch { /* ignore */ }
        clearAuth()
        toast.success('Logged out successfully')
        navigate('/')
    }

    const isActive = path => location.pathname === path ? 'nav-link active' : 'nav-link'

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="navbar-brand">
                    <span className="brand-icon">⚡</span>
                    <span>KnowledgeHub</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/" className={isActive('/')}>Home</Link>
                    {isLoggedIn && (
                        <>
                            <Link to="/articles/new" className={isActive('/articles/new')}>New Article</Link>
                            <Link to="/dashboard" className={isActive('/dashboard')}>My Articles</Link>
                        </>
                    )}
                </div>

                <div className="navbar-actions">
                    {isLoggedIn ? (
                        <>
                            <span className="navbar-user">
                                <span className="user-avatar">{user?.username?.[0]?.toUpperCase()}</span>
                                {user?.username}
                            </span>
                            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                            <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
