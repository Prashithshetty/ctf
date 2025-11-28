import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'

export default function JWTChallenge() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [token, setToken] = useState('')
    const [message, setMessage] = useState('')
    const [flag, setFlag] = useState('')

    const handleLogin = async () => {
        const response = await fetch('/api/jwt-challenge/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        })
        const data = await response.json()

        if (data.token) {
            setToken(data.token)
            setMessage('Login successful! You received a JWT token.')
        } else {
            setMessage('Login failed!')
        }
    }

    const handleVerify = async () => {
        const response = await fetch('/api/jwt-challenge/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token })
        })
        const data = await response.json()

        if (data.flag) {
            setFlag(data.flag)
            setMessage('Congratulations! You found the flag!')
        } else {
            setMessage(data.message || 'Access denied!')
        }
    }

    return (
        <>
            <Head>
                <title>JWT Challenge - PROTON CTF</title>
            </Head>

            <div className="container">
                <Link href="/" className="link">← Back to Challenges</Link>

                <h1>🔐 JWT Token Manipulation</h1>

                <div className="card">
                    <h3>Challenge Description</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        You've discovered a login system that uses JWT tokens for authentication.
                        However, the implementation seems... questionable. Can you exploit it to gain admin access?
                    </p>

                    <div style={{ marginTop: '1rem' }}>
                        <span className="badge badge-medium">Web Security</span>
                        <span className="badge badge-medium">MEDIUM</span>
                    </div>
                </div>

                <div className="card">
                    <h3>Step 1: Login</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Try logging in with guest credentials: <strong>guest / guest123</strong>
                    </p>

                    <input
                        className="input"
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        className="input"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="button" onClick={handleLogin}>Login</button>
                </div>

                {token && (
                    <div className="card">
                        <h3>Step 2: Your JWT Token</h3>
                        <div className="code-block" style={{ wordBreak: 'break-all' }}>
                            {token}
                        </div>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                            💡 Hint: JWT tokens have three parts separated by dots. You can decode them at jwt.io
                            <br />
                            💡 Hint: What happens if you change the algorithm to "none"?
                        </p>
                    </div>
                )}

                <div className="card">
                    <h3>Step 3: Verify Token</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Paste your (possibly modified) token here to verify admin access:
                    </p>

                    <input
                        className="input"
                        type="text"
                        placeholder="JWT Token"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                    />
                    <button className="button" onClick={handleVerify}>Verify Token</button>
                </div>

                {message && (
                    <div className={flag ? 'success' : 'error'}>
                        {message}
                    </div>
                )}

                {flag && (
                    <div className="card" style={{ background: 'rgba(0, 255, 136, 0.1)', borderColor: 'var(--accent-primary)' }}>
                        <h2>🎉 Flag Found!</h2>
                        <div className="code-block" style={{ fontSize: '1.5rem', textAlign: 'center' }}>
                            {flag}
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}
