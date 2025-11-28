export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' })
    }

    const { endpoint } = req.body

    if (!endpoint) {
        return res.status(400).json({ message: 'Endpoint required' })
    }

    // Check if the user found the correct endpoint
    const correctEndpoints = [
        '/api/secret/vault',
        'api/secret/vault',
        '/api/secret/vault/',
    ]

    if (correctEndpoints.includes(endpoint.toLowerCase().trim())) {
        return res.status(200).json({
            message: 'Correct! You found the hidden endpoint!',
            flag: process.env.FLAG_STEGO || 'PROTON{h1dd3n_3ndp01n75}'
        })
    }

    return res.status(400).json({
        message: 'Incorrect endpoint. Keep searching!'
    })
}
