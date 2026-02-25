import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import CreateEditArticlePage from './pages/CreateEditArticlePage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/articles/:id" element={<ArticleDetailPage />} />

                    {/* Protected routes */}
                    <Route path="/articles/new" element={
                        <ProtectedRoute><CreateEditArticlePage /></ProtectedRoute>
                    } />
                    <Route path="/articles/:id/edit" element={
                        <ProtectedRoute><CreateEditArticlePage /></ProtectedRoute>
                    } />
                    <Route path="/dashboard" element={
                        <ProtectedRoute><DashboardPage /></ProtectedRoute>
                    } />

                    {/* 404 fallback */}
                    <Route path="*" element={
                        <div className="empty-state" style={{ marginTop: '80px' }}>
                            <h3>404 — Page Not Found</h3>
                            <p>The page you're looking for doesn't exist.</p>
                        </div>
                    } />
                </Routes>

                <Toaster
                    position="bottom-right"
                    toastOptions={{
                        style: {
                            background: '#1e2235',
                            color: '#e8eaf0',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '12px'
                        },
                        success: { iconTheme: { primary: '#00d4aa', secondary: '#1e2235' } },
                        error: { iconTheme: { primary: '#ff5a6e', secondary: '#1e2235' } }
                    }}
                />
            </BrowserRouter>
        </AuthProvider>
    )
}
