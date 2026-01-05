import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Upload, Video, Users, TrendingUp, Activity,
    User, LogOut, Menu, X, FileVideo, Trash2
} from 'lucide-react';
import './Admin.css';

// Mock data
const players = [
    { id: 1, name: 'John Doe', number: 10, position: 'Forward', videos: 5 },
    { id: 2, name: 'Jane Smith', number: 7, position: 'Midfielder', videos: 3 },
    { id: 3, name: 'Mike Johnson', number: 4, position: 'Defender', videos: 2 },
];

const uploadedVideos = [
    { id: 1, title: 'Match vs Team A', player: 'John Doe', date: '2026-01-02', status: 'analyzed' },
    { id: 2, title: 'Match vs Team B', player: 'John Doe', date: '2025-12-28', status: 'analyzed' },
    { id: 3, title: 'Training Session', player: 'Jane Smith', date: '2025-12-20', status: 'processing' },
];

function AdminPanel({ user, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadData, setUploadData] = useState({
        playerId: '',
        title: '',
        description: ''
    });
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleInputChange = (e) => {
        setUploadData({
            ...uploadData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpload = (e) => {
        e.preventDefault();
        if (!selectedFile || !uploadData.playerId || !uploadData.title) {
            alert('Please fill in all required fields');
            return;
        }

        setUploading(true);
        // Simulate upload
        setTimeout(() => {
            console.log('Uploading:', { file: selectedFile, ...uploadData });
            setUploading(false);
            setSelectedFile(null);
            setUploadData({ playerId: '', title: '', description: '' });
            alert('Video uploaded successfully!');
        }, 2000);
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
                            <Link to="/" className="nav-link">
                                Dashboard
                            </Link>
                            <Link to="/profile" className="nav-link">
                                <User size={18} />
                                Profile
                            </Link>
                            <Link to="/admin" className="nav-link active">
                                Admin Panel
                            </Link>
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
                    <div className="dashboard-header">
                        <div>
                            <h1>Admin Panel</h1>
                            <p className="text-secondary">Manage players and upload match videos</p>
                        </div>
                    </div>

                    {/* Stats Overview */}
                    <div className="stats-grid">
                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                                <Users size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Total Players</p>
                                <h2 className="stat-value">{players.length}</h2>
                            </div>
                        </div>

                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'var(--gradient-secondary)' }}>
                                <Video size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Videos Uploaded</p>
                                <h2 className="stat-value">{uploadedVideos.length}</h2>
                            </div>
                        </div>

                        <div className="stat-card card">
                            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, hsl(45, 100%, 51%) 0%, hsl(38, 92%, 50%) 100%)' }}>
                                <TrendingUp size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-label">Analyzed</p>
                                <h2 className="stat-value">{uploadedVideos.filter(v => v.status === 'analyzed').length}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="admin-grid">
                        {/* Upload Section */}
                        <div className="upload-section card">
                            <div className="section-header">
                                <Upload size={24} />
                                <h3>Upload Match Video</h3>
                            </div>

                            <form onSubmit={handleUpload} className="upload-form">
                                <div className="input-group">
                                    <label htmlFor="playerId" className="input-label">
                                        Select Player *
                                    </label>
                                    <select
                                        id="playerId"
                                        name="playerId"
                                        className="input"
                                        value={uploadData.playerId}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Choose a player...</option>
                                        {players.map(player => (
                                            <option key={player.id} value={player.id}>
                                                {player.name} (#{player.number})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label htmlFor="title" className="input-label">
                                        Video Title *
                                    </label>
                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        className="input"
                                        placeholder="e.g., Match vs Team A"
                                        value={uploadData.title}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label htmlFor="description" className="input-label">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        className="input"
                                        rows="3"
                                        placeholder="Optional notes about the match..."
                                        value={uploadData.description}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="file-upload">
                                    <input
                                        type="file"
                                        id="video-file"
                                        accept="video/*"
                                        onChange={handleFileChange}
                                        style={{ display: 'none' }}
                                    />
                                    <label htmlFor="video-file" className="file-upload-label">
                                        <FileVideo size={24} />
                                        {selectedFile ? selectedFile.name : 'Choose video file'}
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    disabled={uploading}
                                    style={{ width: '100%' }}
                                >
                                    {uploading ? 'Uploading...' : 'Upload & Analyze'}
                                </button>
                            </form>
                        </div>

                        {/* Players List */}
                        <div className="players-section card">
                            <div className="section-header">
                                <Users size={24} />
                                <h3>Players</h3>
                            </div>

                            <div className="players-list">
                                {players.map(player => (
                                    <div key={player.id} className="player-item">
                                        <div className="player-avatar">
                                            <User size={20} />
                                        </div>
                                        <div className="player-info">
                                            <h4>{player.name}</h4>
                                            <p className="text-tertiary">
                                                #{player.number} • {player.position}
                                            </p>
                                        </div>
                                        <div className="player-stats">
                                            <span className="badge badge-primary">
                                                {player.videos} videos
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Videos Table */}
                    <div className="videos-section card">
                        <div className="section-header">
                            <Video size={24} />
                            <h3>Uploaded Videos</h3>
                        </div>

                        <div className="videos-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Player</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {uploadedVideos.map(video => (
                                        <tr key={video.id}>
                                            <td>
                                                <div className="video-title">
                                                    <Video size={16} />
                                                    {video.title}
                                                </div>
                                            </td>
                                            <td>{video.player}</td>
                                            <td className="text-secondary">{video.date}</td>
                                            <td>
                                                {video.status === 'analyzed' ? (
                                                    <span className="badge badge-success">Analyzed</span>
                                                ) : (
                                                    <span className="badge badge-warning">Processing</span>
                                                )}
                                            </td>
                                            <td>
                                                <button className="btn-icon" title="Delete">
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminPanel;
