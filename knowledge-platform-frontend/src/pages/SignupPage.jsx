import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../services/api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './Auth.css'

export default function SignupPage() {
    const [form, setForm] = useState({ username: '', email: '', password: '' })
    const [loading, setLoading] = useState(false)
    const { saveAuth } = useAuth()
    const navigate = useNavigate()

    const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const submit = async e => {
        e.preventDefault()
        setLoading(true)
        try {
            const { data } = await signup(form)
            saveAuth(data)
            toast.success(`Account created! Welcome, ${data.username} 🎉`)
            navigate('/')
        } catch (err) {
            toast.error(err.response?.data?.message || 'Signup failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card card fade-in">
                <div className="auth-header">
                    <div className="auth-logo">⚡</div>
                    <h1>Create account</h1>
                    <p>Join KnowledgeHub and start sharing</p>
                </div>

                <form onSubmit={submit} className="auth-form">
                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input
                            id="signup-username"
                            type="text" name="username" required minLength={3}
                            className="form-input"
                            placeholder="yourname"
                            value={form.username} onChange={handle}
                            autoComplete="username"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            id="signup-email"
                            type="email" name="email" required
                            className="form-input"
                            placeholder="you@example.com"
                            value={form.email} onChange={handle}
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            id="signup-password"
                            type="password" name="password" required minLength={6}
                            className="form-input"
                            placeholder="Min. 6 characters"
                            value={form.password} onChange={handle}
                            autoComplete="new-password"
                        />
                    </div>

                    <button
                        id="signup-submit"
                        type="submit" className="btn btn-primary auth-btn"
                        disabled={loading}
                    >
                        {loading ? 'Creating account…' : 'Create Account'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign In</Link>
                </p>
            </div>
        </div>
    )
}
