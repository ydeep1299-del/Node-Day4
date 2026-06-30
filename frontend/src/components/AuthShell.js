import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function AuthShell({
  title,
  subtitle,
  children,
  footerText,
  footerLink,
  footerHref,
}) {
  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <div className="auth-badge">Aether OS</div>
        <div className="auth-visual-card">
          <p className="eyebrow">Premium access</p>
          <h2>Welcome to a sharper, calmer workspace.</h2>
          <p>
            Keep your flow moving with secure, beautifully designed experiences that feel effortless on every device.
          </p>
          <ul className="feature-list">
            <li>Fast, guided sign-in</li>
            <li>Modern glassmorphism UI</li>
            <li>Responsive by default</li>
          </ul>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          <div className="auth-card-top">
            <div className="brand-row">
              <div className="brand-mark">A</div>
              <div>
                <div className="brand-name">Aether</div>
                <div className="brand-sub">Secure workspace</div>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <h1 className="card-title">{title}</h1>
          <p className="card-sub">{subtitle}</p>

          {children}

          {footerText && (
            <div className="switch-link">
              {footerText}{' '}
              {footerHref ? (
                <Link to={footerHref}>{footerLink}</Link>
              ) : (
                footerLink
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
