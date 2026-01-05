import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import './Auth.css';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            // Demo credentials
            if (email === 'admin@football.ai' && password === 'admin123') {
                onLogin({
                    id: 1,
                    email: email,
                    name: 'Admin User',
                    role: 'admin'
                });
                navigate('/admin');
            } else if (email === 'player@football.ai' && password === 'player123') {
                onLogin({
                    id: 2,
                    email: email,
                    name: 'John Doe',
                    number: 10,
                    role: 'player'
                });
                navigate('/');
            } else {
                setError('Invalid email or password');
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="auth-container">
            <div className="auth-background"></div>
            <div className="auth-content">
                <div className="auth-card card-glass">
                    <div className="auth-header">
                        <div className="auth-icon">
                            <LogIn size={32} />
                        </div>
                        <h1>Welcome Back</h1>
                        <p className="text-secondary">Sign in to access your football analytics</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {error && (
                            <div className="error-message animate-fade-in">
                                {error}
                            </div>
                        )}

                        <div className="input-group">
                            <label htmlFor="email" className="input-label">
                                <Mail size={16} />
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                className="input"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password" className="input-label">
                                <Lock size={16} />
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                className="input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={loading}
                            style={{ width: '100%' }}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p className="text-secondary">
                            Don't have an account?{' '}
                            <Link to="/register" className="auth-link">
                                Sign up
                            </Link>
                        </p>
                    </div>

                    <div className="demo-credentials">
                        <p className="text-tertiary" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                            Demo Credentials:
                        </p>
                        <p className="text-tertiary" style={{ fontSize: '0.75rem' }}>
                            Admin: admin@football.ai / admin123<br />
                            Player: player@football.ai / player123
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
