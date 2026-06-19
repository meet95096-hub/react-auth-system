import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, MapPin, AlertCircle } from 'lucide-react';
import { simulateUnauthorized } from '../services/api';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    location: '',
    joined: ''
  });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        location: user.location || 'San Francisco, CA',
        joined: user.joined || 'March 2024'
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setIsSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your account settings and preferences</p>
      </div>

      <div className="profile-grid">
        <div className="profile-sidebar glass-card">
          <div className="profile-avatar-container">
            <div className="profile-avatar">
              {user?.image ? (
                <img src={user.image} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <User size={48} />
              )}
            </div>
            <h3>{user?.firstName ? `${user.firstName} ${user.lastName}` : (user?.email?.split('@')[0] || 'User')}</h3>
            <span className="role-badge">Administrator</span>
          </div>
          
          <div className="profile-nav">
            <button className="profile-nav-item active">Personal Info</button>
            <button className="profile-nav-item">Security</button>
            <button className="profile-nav-item">Preferences</button>
            <button className="profile-nav-item">API Keys</button>
          </div>
        </div>

        <div className="profile-content glass-card">
          <h2>Personal Information</h2>
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="input-group">
                <label>First Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" size={18} />
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
                </div>
              </div>
              <div className="input-group">
                <label>Last Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" size={18} />
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="input-group">
                <label>Location</label>
                <div className="input-wrapper">
                  <MapPin className="input-icon" size={18} />
                  <input type="text" name="location" value={formData.location} onChange={handleChange} />
                </div>
              </div>
              <div className="input-group">
                <label>Joined</label>
                <div className="input-wrapper">
                  <Calendar className="input-icon" size={18} />
                  <input type="text" name="joined" value={formData.joined} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="form-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {isSaved && <span style={{ color: 'var(--success)', fontWeight: '500' }}>Profile updated!</span>}
              <button type="submit" className="submit-btn">
                Save Changes
              </button>
            </div>
          </form>
        </div>

        <div className="profile-content glass-card" style={{ marginTop: '2rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--warning)' }}>
            <AlertCircle size={20} />
            API Testing
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Click the button below to simulate an unauthorized (401) API response. This will demonstrate how the app catches expired tokens and securely redirects you to the login page.
          </p>
          <button 
            type="button" 
            className="submit-btn" 
            style={{ background: 'var(--danger)', boxShadow: 'none' }}
            onClick={simulateUnauthorized}
          >
            Simulate 401 Unauthorized Response
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
