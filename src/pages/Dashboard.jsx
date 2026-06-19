import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Activity, Users, DollarSign } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, trend }) => (
  <div className="stat-card glass-card">
    <div className="stat-header">
      <div className="stat-icon-wrapper">
        <Icon size={24} className="stat-icon" />
      </div>
      <span className={`trend ${trend > 0 ? 'positive' : 'negative'}`}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
    </div>
    <div className="stat-body">
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, <span className="highlight">{user?.email}</span>!</p>
      </div>
      
      <div className="stats-grid">
        <StatCard icon={Activity} title="Total Sessions" value="1,284" trend={12.5} />
        <StatCard icon={Users} title="Active Users" value="842" trend={5.2} />
        <StatCard icon={DollarSign} title="Revenue" value="$12,450" trend={-2.4} />
        <StatCard icon={ShieldCheck} title="Security Score" value="98/100" trend={1.1} />
      </div>
      
      <div className="dashboard-content glass-card">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="activity-item">
              <div className="activity-indicator"></div>
              <div className="activity-details">
                <p>User authentication successful</p>
                <span className="activity-time">{i * 2 + 1} hours ago</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
