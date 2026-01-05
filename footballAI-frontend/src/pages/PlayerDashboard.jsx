import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, RadarChart, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import {
    TrendingUp, Target, Activity, Award, Video,
    User, LogOut, Menu, X
} from 'lucide-react';
import './Dashboard.css';

// Mock data for demonstration
const performanceData = [
    { match: 'Match 1', goals: 2, assists: 1, rating: 8.5 },
    { match: 'Match 2', goals: 1, assists: 2, rating: 7.8 },
    { match: 'Match 3', goals: 0, assists: 1, rating: 7.2 },
    { match: 'Match 4', goals: 3, assists: 0, rating: 9.1 },
    { match: 'Match 5', goals: 1, assists: 3, rating: 8.7 },
];

const skillsData = [
    { skill: 'Shooting', value: 85 },
    { skill: 'Passing', value: 78 },
    { skill: 'Dribbling', value: 82 },
    { skill: 'Defense', value: 65 },
    { skill: 'Physical', value: 75 },
    { skill: 'Speed', value: 88 },
];

const recentVideos = [
    { id: 1, title: 'Match vs Team A', date: '2026-01-02', analyzed: true },
    { id: 2, title: 'Match vs Team B', date: '2025-12-28', analyzed: true },
    { id: 3, title: 'Training Session', date: '2025-12-20', analyzed: false },
];

function PlayerDashboard({ user, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const stats = {
        totalGoals: 7,
        totalAssists: 7,
        matchesPlayed: 5,
        avgRating: 8.26
    };

    return (
        <div className="dashboard">
            {/* Navigation */}
            <nav className="dashboard-nav">
                <div className="container">
                    <div className="nav-content">
                        <div className="nav-brand">
                            <Activity size={28} className="brand-icon" />
                            <span className="brand-text">Football AI</span>
                        </div>

                        <button
                            className="menu-toggle"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                            <Link to="/" className="nav-link active">
                                Dashboard
                            </Link>
                            <Link to="/profile" className="nav-link">
                                <User size={18} />
                                Profile
                            </Link>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="nav-link">
                                    Admin Panel
                                </Link>
                            )}
                            <button onClick={onLogout} className="btn btn-ghost btn-sm">
                                <LogOut size={18} />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="dashboard-main">
                <div className="container">
                    {/* Header */}
                    <div className="dashboard-header">
                        <div>
                            <h1>Welcome back, {user.name}!</h1>
                            <p className="text-secondary">Here's your performance overview</p>
                        </div>
                        {user.number && (
                            <div className="player-number">
                                #{user.number}
                            </div>
                        )}
                    </div>

                    {/* Stats Grid */}
                    <div className="stats-grid">
                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                                <Target size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Total Goals</p>
                                <h2 className="stat-value">{stats.totalGoals}</h2>
                                <span className="stat-change positive">
                                    <TrendingUp size={16} />
                                    +2 this week
                                </span>
                            </div>
                        </div>

                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'var(--gradient-secondary)' }}>
                                <Activity size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Assists</p>
                                <h2 className="stat-value">{stats.totalAssists}</h2>
                                <span className="stat-change positive">
                                    <TrendingUp size={16} />
                                    +3 this week
                                </span>
                            </div>
                        </div>

                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, hsl(45, 100%, 51%) 0%, hsl(38, 92%, 50%) 100%)' }}>
                                <Award size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Avg Rating</p>
                                <h2 className="stat-value">{stats.avgRating.toFixed(1)}</h2>
                                <span className="stat-change positive">
                                    <TrendingUp size={16} />
                                    +0.3 improvement
                                </span>
                            </div>
                        </div>

                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, hsl(280, 90%, 56%) 0%, hsl(280, 90%, 45%) 100%)' }}>
                                <Video size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Matches Played</p>
                                <h2 className="stat-value">{stats.matchesPlayed}</h2>
                                <span className="stat-change">
                                    This season
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="charts-grid">
                        {/* Performance Chart */}
                        <div className="chart-card card">
                            <h3>Performance Trend</h3>
                            <p className="text-secondary">Your rating over the last 5 matches</p>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={performanceData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                        <XAxis dataKey="match" stroke="var(--color-text-tertiary)" />
                                        <YAxis stroke="var(--color-text-tertiary)" />
                                        <Tooltip
                                            contentStyle={{
                                                background: 'var(--color-bg-elevated)',
                                                border: '1px solid var(--color-border)',
                                                borderRadius: 'var(--radius-md)'
                                            }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="rating"
                                            stroke="var(--color-primary)"
                                            strokeWidth={3}
                                            dot={{ fill: 'var(--color-primary)', r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Goals & Assists Chart */}
                        <div className="chart-card card">
                            <h3>Goals & Assists</h3>
                            <p className="text-secondary">Contribution per match</p>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={performanceData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                        <XAxis dataKey="match" stroke="var(--color-text-tertiary)" />
                                        <YAxis stroke="var(--color-text-tertiary)" />
                                        <Tooltip
                                            contentStyle={{
                                                background: 'var(--color-bg-elevated)',
                                                border: '1px solid var(--color-border)',
                                                borderRadius: 'var(--radius-md)'
                                            }}
                                        />
                                        <Bar dataKey="goals" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                                        <Bar dataKey="assists" fill="var(--color-secondary)" radius={[8, 8, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Skills Radar */}
                        <div className="chart-card card">
                            <h3>Skills Analysis</h3>
                            <p className="text-secondary">AI-powered skill evaluation</p>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={300}>
                                    <RadarChart data={skillsData}>
                                        <PolarGrid stroke="var(--color-border)" />
                                        <PolarAngleAxis dataKey="skill" stroke="var(--color-text-secondary)" />
                                        <PolarRadiusAxis stroke="var(--color-text-tertiary)" />
                                        <Radar
                                            name="Skills"
                                            dataKey="value"
                                            stroke="var(--color-primary)"
                                            fill="var(--color-primary)"
                                            fillOpacity={0.6}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Recent Videos */}
                        <div className="chart-card card">
                            <h3>Recent Videos</h3>
                            <p className="text-secondary">Your analyzed matches</p>
                            <div className="videos-list">
                                {recentVideos.map(video => (
                                    <div key={video.id} className="video-item">
                                        <div className="video-icon">
                                            <Video size={20} />
                                        </div>
                                        <div className="video-info">
                                            <h4>{video.title}</h4>
                                            <p className="text-tertiary">{video.date}</p>
                                        </div>
                                        <div>
                                            {video.analyzed ? (
                                                <span className="badge badge-success">Analyzed</span>
                                            ) : (
                                                <span className="badge badge-warning">Pending</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default PlayerDashboard;
