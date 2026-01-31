'use client';

import { useState, useEffect, useRef } from 'react';
import {
    getCustomLaws,
    saveCustomLaw,
    deleteCustomLaw,
    toggleLawActive,
    importLaws,
    exportLaws,
    SAMPLE_LAWS,
    type CustomLaw
} from '@/lib/legal/knowledge-base';

export default function KnowledgeBasePage() {
    const [laws, setLaws] = useState<CustomLaw[]>([]);
    const [isAddingNew, setIsAddingNew] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [importStatus, setImportStatus] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Form state
    const [formData, setFormData] = useState({
        section: '',
        title: '',
        description: '',
        fullText: '',
        keywords: '',
        redFlags: '',
        riskWeight: 5,
        source: ''
    });

    useEffect(() => {
        setLaws(getCustomLaws());
    }, []);

    const refreshLaws = () => {
        setLaws(getCustomLaws());
    };

    const handleAddSampleLaws = () => {
        for (const law of SAMPLE_LAWS) {
            saveCustomLaw(law);
        }
        refreshLaws();
        setImportStatus({ message: `Added ${SAMPLE_LAWS.length} sample laws from Indian Contract Act`, type: 'success' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        saveCustomLaw({
            section: formData.section,
            title: formData.title,
            description: formData.description,
            fullText: formData.fullText,
            keywords: formData.keywords.split(',').map(k => k.trim()).filter(k => k),
            redFlags: formData.redFlags.split(',').map(r => r.trim()).filter(r => r),
            riskWeight: formData.riskWeight,
            source: formData.source,
            isActive: true
        });

        setFormData({
            section: '',
            title: '',
            description: '',
            fullText: '',
            keywords: '',
            redFlags: '',
            riskWeight: 5,
            source: ''
        });
        setIsAddingNew(false);
        refreshLaws();
        setImportStatus({ message: 'Law added successfully!', type: 'success' });
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this law?')) {
            deleteCustomLaw(id);
            refreshLaws();
        }
    };

    const handleToggle = (id: string) => {
        toggleLawActive(id);
        refreshLaws();
    };

    const handleExport = () => {
        const data = exportLaws();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'legal-knowledge-base.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result as string;
            const result = importLaws(content);

            if (result.errors.length > 0) {
                setImportStatus({
                    message: `Imported ${result.imported} laws. Errors: ${result.errors.join('; ')}`,
                    type: result.imported > 0 ? 'success' : 'error'
                });
            } else {
                setImportStatus({
                    message: `Successfully imported ${result.imported} laws!`,
                    type: 'success'
                });
            }
            refreshLaws();
        };
        reader.readAsText(file);
    };

    return (
        <div className="knowledge-base">
            <header className="kb-header">
                <div className="container">
                    <a href="/" className="back-link">← Back to Analyzer</a>
                    <h1>📚 Legal Knowledge Base</h1>
                    <p className="kb-subtitle">
                        Manage laws, regulations, and legal references used by your AI Legal Lawyer
                    </p>
                </div>
            </header>

            <main className="container">
                {/* Action Bar */}
                <div className="action-bar">
                    <div className="action-left">
                        <button className="btn btn-primary" onClick={() => setIsAddingNew(true)}>
                            + Add New Law
                        </button>
                        <button className="btn btn-secondary" onClick={handleAddSampleLaws}>
                            📥 Load Sample Laws
                        </button>
                    </div>
                    <div className="action-right">
                        <button className="btn btn-secondary" onClick={handleExport}>
                            📤 Export
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".json"
                            onChange={handleImport}
                            style={{ display: 'none' }}
                        />
                        <button className="btn btn-secondary" onClick={() => fileInputRef.current?.click()}>
                            📥 Import JSON
                        </button>
                    </div>
                </div>

                {/* Status Message */}
                {importStatus && (
                    <div className={`status-message ${importStatus.type}`}>
                        {importStatus.message}
                        <button onClick={() => setImportStatus(null)}>×</button>
                    </div>
                )}

                {/* Add New Law Form */}
                {isAddingNew && (
                    <div className="add-law-form card">
                        <h3>Add New Law / Regulation</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Section / Article Number *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="e.g., Section 27"
                                        value={formData.section}
                                        onChange={e => setFormData({ ...formData, section: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Title *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="e.g., Restraint of Trade"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Short Description *</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Brief summary of what this law covers"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Full Text / Details</label>
                                <textarea
                                    className="input textarea"
                                    placeholder="Complete text of the law, explanation, and relevance for freelancers..."
                                    value={formData.fullText}
                                    onChange={e => setFormData({ ...formData, fullText: e.target.value })}
                                    rows={6}
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Keywords (comma-separated)</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="non-compete, restraint, trade"
                                        value={formData.keywords}
                                        onChange={e => setFormData({ ...formData, keywords: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Red Flag Phrases (comma-separated)</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="cannot work for competitor, non-compete period"
                                        value={formData.redFlags}
                                        onChange={e => setFormData({ ...formData, redFlags: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Risk Weight (1-10)</label>
                                    <input
                                        type="number"
                                        className="input"
                                        min={1}
                                        max={10}
                                        value={formData.riskWeight}
                                        onChange={e => setFormData({ ...formData, riskWeight: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Source</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="e.g., Indian Contract Act, 1872"
                                        value={formData.source}
                                        onChange={e => setFormData({ ...formData, source: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setIsAddingNew(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Save Law
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Laws List */}
                <div className="laws-list">
                    <h2>📜 Your Legal Knowledge Base ({laws.length} laws)</h2>

                    {laws.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📚</div>
                            <h3>No laws in your knowledge base yet</h3>
                            <p>Add laws manually or load sample Indian Contract Act provisions to get started.</p>
                            <button className="btn btn-primary" onClick={handleAddSampleLaws}>
                                📥 Load Sample Laws
                            </button>
                        </div>
                    ) : (
                        <div className="laws-grid">
                            {laws.map(law => (
                                <div key={law.id} className={`law-card card ${!law.isActive ? 'inactive' : ''}`}>
                                    <div className="law-card-header">
                                        <span className="law-section">{law.section}</span>
                                        <div className="law-actions">
                                            <button
                                                className={`toggle-btn ${law.isActive ? 'active' : ''}`}
                                                onClick={() => handleToggle(law.id)}
                                                title={law.isActive ? 'Disable' : 'Enable'}
                                            >
                                                {law.isActive ? '✓' : '○'}
                                            </button>
                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(law.id)}
                                                title="Delete"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="law-title">{law.title}</h3>
                                    <p className="law-description">{law.description}</p>
                                    <div className="law-meta">
                                        <span className="law-source">{law.source}</span>
                                        <span className={`risk-badge risk-${law.riskWeight >= 8 ? 'high' : law.riskWeight >= 5 ? 'medium' : 'low'}`}>
                                            Risk: {law.riskWeight}/10
                                        </span>
                                    </div>
                                    {law.keywords.length > 0 && (
                                        <div className="law-keywords">
                                            {law.keywords.slice(0, 3).map((kw, i) => (
                                                <span key={i} className="keyword-tag">{kw}</span>
                                            ))}
                                            {law.keywords.length > 3 && (
                                                <span className="keyword-more">+{law.keywords.length - 3}</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <style jsx>{`
        .knowledge-base {
          min-height: 100vh;
          padding-bottom: 4rem;
        }
        
        .kb-header {
          padding: 3rem 0 2rem;
          text-align: center;
          border-bottom: 1px solid var(--border-subtle);
          margin-bottom: 2rem;
        }
        
        .back-link {
          display: inline-block;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }
        
        .kb-header h1 {
          margin-bottom: 0.5rem;
        }
        
        .kb-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        
        .action-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
        }
        
        .action-left, .action-right {
          display: flex;
          gap: 0.75rem;
        }
        
        .status-message {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          border-radius: var(--radius-lg);
          margin-bottom: 1.5rem;
        }
        
        .status-message.success {
          background: var(--risk-low-bg);
          border: 1px solid rgba(34, 197, 94, 0.3);
          color: var(--risk-low);
        }
        
        .status-message.error {
          background: var(--risk-high-bg);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: var(--risk-high);
        }
        
        .status-message button {
          background: none;
          border: none;
          font-size: 1.25rem;
          cursor: pointer;
          color: inherit;
        }
        
        .add-law-form {
          margin-bottom: 2rem;
        }
        
        .add-law-form h3 {
          margin-bottom: 1.5rem;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        
        .form-group {
          margin-bottom: 1rem;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .textarea {
          resize: vertical;
          min-height: 120px;
        }
        
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        
        .laws-list h2 {
          margin-bottom: 1.5rem;
        }
        
        .laws-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
        }
        
        .law-card {
          padding: 1.25rem;
        }
        
        .law-card.inactive {
          opacity: 0.5;
        }
        
        .law-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }
        
        .law-section {
          font-weight: 600;
          color: var(--accent-primary-light);
          font-size: 0.9rem;
        }
        
        .law-actions {
          display: flex;
          gap: 0.5rem;
        }
        
        .toggle-btn, .delete-btn {
          background: var(--bg-tertiary);
          border: none;
          border-radius: var(--radius-sm);
          padding: 0.25rem 0.5rem;
          cursor: pointer;
          font-size: 0.85rem;
        }
        
        .toggle-btn.active {
          background: var(--risk-low-bg);
          color: var(--risk-low);
        }
        
        .delete-btn:hover {
          background: var(--risk-high-bg);
        }
        
        .law-title {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }
        
        .law-description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
          line-height: 1.5;
        }
        
        .law-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }
        
        .law-source {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        
        .risk-badge {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
        }
        
        .risk-high {
          background: var(--risk-high-bg);
          color: var(--risk-high);
        }
        
        .risk-medium {
          background: var(--risk-medium-bg);
          color: var(--risk-medium);
        }
        
        .risk-low {
          background: var(--risk-low-bg);
          color: var(--risk-low);
        }
        
        .law-keywords {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        
        .keyword-tag {
          font-size: 0.7rem;
          padding: 0.15rem 0.4rem;
          background: var(--bg-tertiary);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
        }
        
        .keyword-more {
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background: var(--bg-glass);
          border-radius: var(--radius-xl);
        }
        
        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }
        
        .empty-state h3 {
          margin-bottom: 0.5rem;
        }
        
        .empty-state p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .action-bar {
            flex-direction: column;
          }
          
          .action-left, .action-right {
            width: 100%;
            flex-wrap: wrap;
          }
        }
      `}</style>
        </div>
    );
}
