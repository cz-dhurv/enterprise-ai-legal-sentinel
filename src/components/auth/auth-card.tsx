'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { authenticate, registerUser } from "@/lib/actions/auth"
import "@/styles/auth.css"

function SubmitButton({ mode }: { mode: 'signin' | 'signup' }) {
    const { pending } = useFormStatus()
    return (
        <button type="submit" disabled={pending} className="submit-btn" style={{ marginTop: '20px' }}>
            {pending ? 'Processing...' : (mode === 'signin' ? 'SIGN IN' : 'SIGN UP')}
        </button>
    )
}

export function AuthCard() {
    const [role, setRole] = useState<'user' | 'admin'>('user');
    const [mode, setMode] = useState<'signin' | 'signup'>('signin');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    async function handleSubmit(formData: FormData) {
        setError(null);
        setSuccess(null);

        if (role === 'admin') {
            setError("Admin login is not yet implemented.");
            return;
        }

        if (mode === 'signup') {
            // Client-side validation fallback or additional logic if needed
            const result = await registerUser(formData);
            if (result?.error) {
                setError(result.error);
            } else if (result?.success) {
                setSuccess(result.success as string);
                setMode('signin'); // Switch to sign in on success
            }
        } else {
            // Sign In
            const result = await authenticate(undefined, formData);
            if (result) {
                setError(result);
            }
        }
    }

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                {/* Role Toggle */}
                <div className="role-toggle" data-selected={role}>
                    <div className="role-highlight"></div>
                    <div className={`role-btn ${role === 'user' ? 'active' : ''}`} onClick={() => setRole('user')}>
                        USER
                    </div>
                    <div className={`role-btn ${role === 'admin' ? 'active' : ''}`} onClick={() => setRole('admin')}>
                        ADMIN
                    </div>
                </div>

                {/* Mode Tabs */}
                <div className="mode-tabs">
                    <button
                        className={`mode-tab ${mode === 'signin' ? 'active' : ''}`}
                        onClick={() => setMode('signin')}
                    >
                        SIGN IN
                    </button>
                    <button
                        className={`mode-tab ${mode === 'signup' ? 'active' : ''}`}
                        onClick={() => setMode('signup')}
                    >
                        SIGN UP
                    </button>
                </div>

                {/* Form */}
                <form action={handleSubmit}>
                    {error && <div className="error-msg">{error}</div>}
                    {success && <div className="error-msg" style={{ background: 'rgba(34, 197, 94, 0.2)', borderColor: 'rgba(34, 197, 94, 0.5)', color: '#86efac' }}>{success}</div>}

                    {mode === 'signup' && (
                        <div className="input-group">
                            <input
                                name="name"
                                type="text"
                                placeholder="Full Name"
                                className="input-field"
                                required
                            />
                        </div>
                    )}

                    <div className="input-group">
                        <input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            className="input-field"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            className="input-field"
                            required
                            minLength={6}
                        />
                    </div>

                    {mode === 'signin' && (
                        <a href="#" className="forgot-password">Forgot Password?</a>
                    )}

                    <SubmitButton mode={mode} />
                </form>

                {/* Social Sidebar */}
                <div className="social-sidebar">
                    <div className="social-icon">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.791 1.657-2.791 3.55v1.698h3.343l-.528 3.667h-2.815v7.98c5.087-.711 9-5.06 9-10.307C23.123 5.378 17.979.231 11.624.231S.125 5.378.125 11.662c0 5.248 3.916 9.597 8.976 10.309V23.691z" />
                        </svg>
                    </div>
                    <div className="social-icon">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    )
}
