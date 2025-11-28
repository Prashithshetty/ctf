import jwt from 'jsonwebtoken'

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' })
    }

    const { username, password } = req.body

    // Simple authentication (intentionally weak)
    if (username === 'guest' && password === 'guest123') {
        // Create a JWT token with a weak secret
        const token = jwt.sign(
            {
                username: 'guest',
                role: 'user',
                admin: false
            },
            'weak_secret_key_123', // Intentionally weak secret
            { algorithm: 'HS256' }
        )

        return res.status(200).json({ token })
    }

    return res.status(401).json({ message: 'Invalid credentials' })
}
