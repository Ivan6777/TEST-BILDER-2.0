import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    User, Mail, Hash, Camera, Save, Activity,
    LogOut, Menu, X
} from 'lucide-react';
import './Profile.css';

function PlayerProfile({ user, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user.name || '',
        email: user.email || '',
        number: user.number || '',
        bio: 'Passionate football player dedicated to improving my game through data-driven insights.',
        position: 'Forward',
        team: 'FC Analytics'
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would update the user profile via API
        console.log('Updated profile:', formData);
        setEditing(false);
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
                            <Link to="/profile" className="nav-link active">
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
                    <div className="profile-layout">
                        {/* Profile Card */}
                        <div className="profile-card card">
                            <div className="profile-header">
                                <div className="profile-avatar">
                                    <User size={48} />
                                    <button className="avatar-upload">
                                        <Camera size={16} />
                                    </button>
                                </div>
                                <h2>{formData.name}</h2>
                                <p className="text-secondary">{formData.position} • {formData.team}</p>
                                {formData.number && (
                                    <div className="profile-number">#{formData.number}</div>
                                )}
                            </div>

                            <div className="profile-stats">
                                <div className="profile-stat">
                                    <h3>47</h3>
                                    <p>Matches</p>
                                </div>
                                <div className="profile-stat">
                                    <h3>23</h3>
                                    <p>Goals</p>
                                </div>
                                <div className="profile-stat">
                                    <h3>15</h3>
                                    <p>Assists</p>
                                </div>
                            </div>

                            <div className="profile-bio">
                                <h4>About</h4>
                                <p className="text-secondary">{formData.bio}</p>
                            </div>
                        </div>

                        {/* Edit Form */}
                        <div className="profile-form-card card">
                            <div className="form-header">
                                <h3>Profile Information</h3>
                                {!editing ? (
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => setEditing(true)}
                                    >
                                        Edit Profile
                                    </button>
                                ) : (
                                    <button
                                        className="btn btn-ghost btn-sm"
                                        onClick={() => setEditing(false)}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleSubmit} className="profile-form">
                                <div className="input-group">
                                    <label htmlFor="name" className="input-label">
                                        <User size={16} />
                                        Full Name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        className="input"
                                        value={formData.name}
                                        onChange={handleChange}
                                        disabled={!editing}
                                    />
                                </div>

                                <div className="input-group">
                                    <label htmlFor="email" className="input-label">
                                        <Mail size={16} />
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        className="input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={!editing}
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="input-group">
                                        <label htmlFor="number" className="input-label">
                                            <Hash size={16} />
                                            Jersey Number
                                        </label>
                                        <input
                                            id="number"
                                            name="number"
                                            type="number"
                                            className="input"
                                            value={formData.number}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            min="1"
                                            max="99"
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label htmlFor="position" className="input-label">
                                            Position
                                        </label>
                                        <select
                                            id="position"
                                            name="position"
                                            className="input"
                                            value={formData.position}
                                            onChange={handleChange}
                                            disabled={!editing}
                                        >
                                            <option>Forward</option>
                                            <option>Midfielder</option>
                                            <option>Defender</option>
                                            <option>Goalkeeper</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label htmlFor="team" className="input-label">
                                        Team
                                    </label>
                                    <input
                                        id="team"
                                        name="team"
                                        type="text"
                                        className="input"
                                        value={formData.team}
                                        onChange={handleChange}
                                        disabled={!editing}
                                    />
                                </div>

                                <div className="input-group">
                                    <label htmlFor="bio" className="input-label">
                                        Bio
                                    </label>
                                    <textarea
                                        id="bio"
                                        name="bio"
                                        className="input"
                                        rows="4"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        disabled={!editing}
                                    />
                                </div>

                                {editing && (
                                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                        <Save size={18} />
                                        Save Changes
                                    </button>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default PlayerProfile;
