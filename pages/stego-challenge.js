import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'

export default function StegoChallenge() {
    const [input, setInput] = useState('')
    const [message, setMessage] = useState('')
    const [flag, setFlag] = useState('')

    useEffect(() => {
        // Hidden hint in console
        console.log('%c🚀 PROTON CTF - Hidden Endpoint Challenge', 'color: #00ff88; font-size: 20px; font-weight: bold;')
        console.log('%cLooking for something? Check the network tab...', 'color: #00d4ff; font-size: 14px;')
        console.log('%cOr maybe try looking at /api/secret/...', 'color: #b4c5e4; font-size: 12px;')

        // Make a suspicious API call that shows in network tab
        fetch('/api/secret/check-status')
            .then(res => res.json())
            .then(data => console.log('API Response:', data))
            .catch(() => { })
    }, [])

    const handleSubmit = async () => {
        const response = await fetch('/api/stego-challenge/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ endpoint: input })
        })
        const data = await response.json()

        if (data.flag) {
            setFlag(data.flag)
            setMessage('Congratulations! You found the hidden endpoint!')
        } else {
            setMessage(data.message || 'Incorrect! Keep searching.')
        }
    }

    return (
        <>
            <Head>
                <title>Hidden Endpoint Challenge - PROTON CTF</title>
            </Head>

            <div className="container">
                <Link href="/" className="link">← Back to Challenges</Link>

                <h1>🔍 Hidden Endpoint</h1>

                <div className="card">
                    <h3>Challenge Description</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        Sometimes the best hiding spots are in plain sight. This application has a secret API endpoint
                        that contains sensitive information. Can you find it?
                    </p>

                    <div style={{ marginTop: '1rem' }}>
                        <span className="badge badge-medium">OSINT</span>
                        <span className="badge badge-medium">Web</span>
                        <span className="badge badge-easy">EASY</span>
                    </div>
                </div>

                <div className="card">
                    <h3>Your Mission</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                        🎯 Find the hidden API endpoint
                        <br />
                        🔑 Access it to retrieve the flag
                        <br />
                        💡 The endpoint is somewhere in <code style={{ color: 'var(--accent-primary)' }}>/api/secret/...</code>
                    </p>
                </div>

                {/* Hidden comment with a clue */}
                {/* 
          PROTON CTF HINT: The endpoint path contains a word related to storage.
          Try common API endpoint names like: data, treasure, vault, flag, etc.
        */}

                <div className="card">
                    <h3>Submit the Endpoint</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Found the endpoint? Enter its full path here:
                    </p>

                    <input
                        className="input"
                        type="text"
                        placeholder="/api/secret/..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button className="button" onClick={handleSubmit}>Submit</button>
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

                <div className="card">
                    <h3>🛠️ Tools You Might Need</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        • Browser Developer Tools (F12)
                        <br />
                        • Network Tab
                        <br />
                        • Console Tab
                        <br />
                        • View Page Source
                        <br />
                        • Common sense!
                    </p>
                </div>
            </div>

            <style jsx>{`
        code {
          background: var(--bg-primary);
          padding: 0.2rem 0.4rem;
          border-radius: 3px;
          font-family: 'Courier New', monospace;
        }
      `}</style>
        </>
    )
}
