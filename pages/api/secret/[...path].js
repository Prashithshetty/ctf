export default function handler(req, res) {
    const { path } = req.query

    // This is a red herring endpoint - shows up in network tab
    if (!path || path.length === 0) {
        return res.status(200).json({
            status: 'online',
            message: 'API is running',
            hint: 'You\'re getting warmer...'
        })
    }

    // Check if they found the vault endpoint
    if (path[0] === 'check-status') {
        return res.status(200).json({
            status: 'active',
            endpoints: ['check-status', 'health', '???'],
            hint: 'There are more endpoints here... try exploring!'
        })
    }

    if (path[0] === 'vault') {
        return res.status(200).json({
            success: true,
            message: 'You found the secret vault!',
            flag: process.env.FLAG_STEGO || 'PROTON{h1dd3n_3ndp01n75}',
            congratulations: 'Well done, hacker! You discovered the hidden endpoint!'
        })
    }

    // Other paths return a hint
    return res.status(404).json({
        error: 'Endpoint not found',
        hint: 'Try different paths... something related to storage or treasures?'
    })
}
