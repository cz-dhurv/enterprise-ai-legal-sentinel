'use client';

import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';

export default function Header() {
  const { data: session, status } = useSession();
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedApiKey, setSavedApiKey] = useState<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem('gemini_api_key') : null
  );

  const handleSaveApiKey = () => {
    if (apiKeyInput.trim()) {
      localStorage.setItem('gemini_api_key', apiKeyInput.trim());
      setSavedApiKey(apiKeyInput.trim());
      setIsModalOpen(false);
      setApiKeyInput('');
    }
  };

  const handleClearApiKey = () => {
    localStorage.removeItem('gemini_api_key');
    setSavedApiKey(null);
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <span className="logo-icon">⚖️</span>
              <span className="logo-text">Legal Sentinel</span>
            </div>
            <nav className="nav">
              <a href="/knowledge-base" className="nav-link">
                📚 Knowledge Base
              </a>
              <button
                className="btn btn-secondary"
                onClick={() => setIsModalOpen(true)}
              >
                {savedApiKey ? '🔑 API Key Set' : '🔑 Set API Key'}
              </button>

              {status === 'authenticated' && session?.user ? (
                <div className="user-menu">
                  <span className="user-name">👤 {session.user.name || session.user.email}</span>
                  <button className="nav-link btn-link" onClick={() => signOut()}>Logout</button>
                </div>
              ) : status === 'loading' ? (
                <span>...</span>
              ) : (
                <div className="auth-buttons">
                  <a href="/login" className="nav-link">Log In</a>
                  <a href="/signup" className="btn btn-primary btn-sm">Sign Up</a>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Google Gemini API Key</h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <div className="modal-content">
              <p className="modal-description">
                Enter your Gemini API key to enable AI-powered analysis.
                Your key is stored locally in your browser and never sent to our servers.
              </p>
              {savedApiKey ? (
                <div className="api-key-status">
                  <span className="status-badge success">✓ API Key Configured</span>
                  <button className="btn btn-secondary" onClick={handleClearApiKey}>
                    Remove Key
                  </button>
                </div>
              ) : (
                <>
                  <input
                    type="password"
                    className="input"
                    placeholder="AIza..."
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSaveApiKey()}
                  />
                  <div className="modal-actions">
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="get-key-link"
                    >
                      Get a free API key →
                    </a>
                    <button className="btn btn-primary" onClick={handleSaveApiKey}>
                      Save Key
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .header {
          padding: 1rem 0;
          border-bottom: 1px solid var(--border-subtle);
          position: sticky;
          top: 0;
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          z-index: 100;
        }
        
        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .logo-icon {
          font-size: 1.75rem;
        }
        
        .logo-text {
          font-size: 1.25rem;
          font-weight: 600;
        }
        
        .nav {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .nav-link {
          color: var(--text-secondary);
          font-size: 0.95rem;
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }
        
        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-glass);
        }
        
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        
        .modal {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          width: 90%;
          max-width: 450px;
          overflow: hidden;
        }
        
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border-subtle);
        }
        
        .modal-header h3 {
          font-size: 1.1rem;
          font-weight: 600;
        }
        
        .modal-close {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 1.5rem;
          cursor: pointer;
          line-height: 1;
          padding: 0.25rem;
        }
        
        .modal-close:hover {
          color: var(--text-primary);
        }
        
        .modal-content {
          padding: 1.5rem;
        }
        
        .modal-description {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 1.25rem;
          line-height: 1.6;
        }
        
        .modal-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1rem;
        }
        
        .get-key-link {
          font-size: 0.9rem;
        }
        
        .api-key-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem;
          background: var(--bg-tertiary);
          border-radius: var(--radius-md);
        }
        
        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
        }
        
        .status-badge.success {
          color: var(--risk-low);
        }

        .user-menu {
            display: flex;
            align-items: center;
            gap: 1rem;
            font-size: 0.9rem;
            color: var(--text-secondary);
        }

        .auth-buttons {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .btn-sm {
            padding: 0.4rem 0.8rem;
            font-size: 0.85rem;
        }
        
        .btn-link {
            background: none;
            border: none;
            cursor: pointer;
            font-family: inherit;
        }
      `}</style>
    </>
  );
}
