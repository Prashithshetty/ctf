import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'

export default function CryptoChallenge() {
    const [input, setInput] = useState('')
    const [message, setMessage] = useState('')
    const [flag, setFlag] = useState('')

    // The encrypted message (ROT13 + XOR with key 42)
    const encryptedMessage = "4b5e464a5f4d464c414e464b5e5f464e414c5e4d4a5f"

    const handleDecode = async () => {
        const response = await fetch('/api/crypto-challenge/decode', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ decoded: input })
        })
        const data = await response.json()

        if (data.flag) {
            setFlag(data.flag)
            setMessage('Congratulations! You cracked the cipher!')
        } else {
            setMessage(data.message || 'Incorrect! Try again.')
        }
    }

    return (
        <>
            <Head>
                <title>Crypto Challenge - PROTON CTF</title>
            </Head>

            <div className="container">
                <Link href="/" className="link">← Back to Challenges</Link>

                <h1>🔢 ROT13 + XOR Cipher</h1>

                <div className="card">
                    <h3>Challenge Description</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        An encrypted message has been intercepted. Intelligence suggests it uses a combination
                        of classical and modern encryption techniques. Can you decode it?
                    </p>

                    <div style={{ marginTop: '1rem' }}>
                        <span className="badge badge-medium">Cryptography</span>
                        <span className="badge badge-easy">EASY-MEDIUM</span>
                    </div>
                </div>

                <div className="card">
                    <h3>Encrypted Message</h3>
                    <div className="code-block" style={{ fontSize: '1.2rem', textAlign: 'center' }}>
                        {encryptedMessage}
                    </div>

                    <div style={{ marginTop: '2rem' }}>
                        <h3>Hints</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                            💡 The message is in hexadecimal format
                            <br />
                            💡 It's encrypted with XOR using a single byte key
                            <br />
                            💡 After XOR decryption, you'll need to apply ROT13
                            <br />
                            💡 Common XOR keys for CTFs are small numbers (try 0-255)
                            <br />
                            💡 The decrypted message will tell you what to do next
                        </p>
                    </div>
                </div>

                <div className="card">
                    <h3>Decode the Message</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        What's the final decoded message?
                    </p>

                    <input
                        className="input"
                        type="text"
                        placeholder="Enter the decoded message"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button className="button" onClick={handleDecode}>Submit</button>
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
                        • Online hex to text converter
                        <br />
                        • XOR cipher decoder
                        <br />
                        • ROT13 decoder
                        <br />
                        • Or write your own script!
                    </p>
                </div>
            </div>
        </>
    )
}
