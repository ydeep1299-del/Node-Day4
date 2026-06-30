import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Scene from '../components/Scene';
import ThemeToggle from '../components/ThemeToggle';
import '../index.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem('name') || 'User';
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    navigate('/login');
  };

  const hour = time.getHours();
  const greeting = hour < 12 ? '🌤 Good morning' : hour < 17 ? '☀️ Good afternoon' : '🌙 Good evening';

  return (
    <>
      <Scene />
      <div className="dash-page">
        <nav className="dash-nav">
          <div className="dash-logo">Aether</div>
          <div className="nav-actions">
            <div className="pill">Secure session</div>
            <ThemeToggle />
            <button className="btn-ghost" onClick={logout}>Sign out</button>
          </div>
        </nav>

        <div className="dash-hero">
          <div className="hero-chip">Live workspace</div>
          <h1>{greeting}, {name}!</h1>
          <p>Your account is active and your experience has been refreshed for clarity, calm, and momentum.</p>
          <div className="hero-actions">
            <button className="btn-primary btn-small">Open insights</button>
            <button className="btn-secondary btn-small">Review profile</button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card featured">
            <div className="stat-icon violet">🔐</div>
            <div className="stat-label">Auth Status</div>
            <div className="stat-value">Active</div>
            <span className="badge">JWT Verified</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon cyan">⏱</div>
            <div className="stat-label">Local Time</div>
            <div className="stat-value time-value">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <span className="badge badge-live">Live</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon pink">👤</div>
            <div className="stat-label">Signed In As</div>
            <div className="stat-value user-value">{name}</div>
            <span className="badge badge-member">Member</span>
          </div>
        </div>

        <div className="insight-grid">
          <div className="insight-card">
            <p className="insight-title">Today’s focus</p>
            <h3>Keep momentum high</h3>
            <p>Every interaction is designed to feel focused, quick, and effortless.</p>
            <div className="mini-chart" aria-hidden="true">
              <span style={{ height: '45%' }} />
              <span style={{ height: '78%' }} />
              <span style={{ height: '60%' }} />
              <span style={{ height: '92%' }} />
              <span style={{ height: '70%' }} />
            </div>
          </div>
          <div className="insight-card">
            <p className="insight-title">System health</p>
            <h3>All systems clear</h3>
            <p>Your session remains protected while the interface stays beautifully responsive.</p>
            <div className="widget-row">
              <div className="widget-pill">Realtime</div>
              <div className="widget-pill">Protected</div>
              <div className="widget-pill">Fast</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
