import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
    const challenges = [
        {
            id: 1,
            title: 'JWT Token Manipulation',
            description: 'Exploit a weak JWT implementation to gain admin access.',
            difficulty: 'medium',
            category: 'Web Security',
            link: '/jwt-challenge'
        },
        {
            id: 2,
            title: 'ROT13 + XOR Cipher',
            description: 'Decode a message encrypted with multiple cipher layers.',
            difficulty: 'easy',
            category: 'Cryptography',
            link: '/crypto-challenge'
        },
        {
            id: 3,
            title: 'Hidden Endpoint',
            description: 'Discover the secret API endpoint hidden in plain sight.',
            difficulty: 'easy',
            category: 'OSINT/Web',
            link: '/stego-challenge'
        }
    ]

    return (
        <>
            <Head>
                <title>PROTON CTF Challenges</title>
                <meta name="description" content="Capture The Flag challenges" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>

            <div className="container">
                <h1>⚡ PROTON CTF ⚡</h1>

                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                        Welcome to PROTON CTF Challenges!
                    </p>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        All flags follow the format: <span style={{ color: 'var(--accent-primary)' }}>PROTON{'{'}l33t_sp34k_h3r3{'}'}</span>
                    </p>
                </div>

                <div className="grid">
                    {challenges.map((challenge) => (
                        <div key={challenge.id} className="card">
                            <h2>{challenge.title}</h2>
                            <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>
                                {challenge.description}
                            </p>

                            <div style={{ marginBottom: '1rem' }}>
                                <span className="badge badge-medium">{challenge.category}</span>
                                <span className={`badge badge-${challenge.difficulty}`}>
                                    {challenge.difficulty.toUpperCase()}
                                </span>
                            </div>

                            <Link href={challenge.link} className="link">
                                <button className="button">Start Challenge →</button>
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="card" style={{ marginTop: '3rem' }}>
                    <h3>🎯 About These Challenges</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        These CTF challenges are designed to test your skills in web security, cryptography, and OSINT.
                        Each challenge has a unique flag in the PROTON format. Good luck, hacker!
                    </p>
                </div>
            </div>
        </>
    )
}
