import jwt from 'jsonwebtoken'

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' })
    }

    const { token } = req.body

    if (!token) {
        return res.status(400).json({ message: 'Token required' })
    }

    try {
        // Vulnerability: accepts "none" algorithm and bypasses verification
        const parts = token.split('.')

        if (parts.length === 3) {
            // Decode without verification to check for "none" algorithm
            const header = JSON.parse(Buffer.from(parts[0], 'base64').toString())
            const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString())

            // Vulnerability 1: Accept "none" algorithm
            if (header.alg === 'none' || header.alg === 'None' || header.alg === 'NONE') {
                if (payload.admin === true || payload.role === 'admin') {
                    return res.status(200).json({
                        message: 'Admin access granted!',
                        flag: process.env.FLAG_JWT || 'PROTON{jw7_53cr375_4r3_n07_s4f3}'
                    })
                }
            }

            // Vulnerability 2: Weak secret can be brute-forced
            try {
                const decoded = jwt.verify(token, 'weak_secret_key_123')

                if (decoded.admin === true || decoded.role === 'admin') {
                    return res.status(200).json({
                        message: 'Admin access granted!',
                        flag: process.env.FLAG_JWT || 'PROTON{jw7_53cr375_4r3_n07_s4f3}'
                    })
                }

                return res.status(403).json({
                    message: 'Token is valid but you are not an admin'
                })
            } catch (err) {
                return res.status(401).json({
                    message: 'Invalid token signature'
                })
            }
        }
    } catch (error) {
        return res.status(400).json({ message: 'Invalid token format' })
    }

    return res.status(403).json({ message: 'Access denied' })
}
