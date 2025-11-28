export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' })
    }

    const { decoded } = req.body

    if (!decoded) {
        return res.status(400).json({ message: 'Decoded message required' })
    }

    // The original message before encryption:
    // "CRYPTO IS FUN" -> ROT13 -> "PELCGB VF SHA" -> XOR with 42 -> hex
    // To decode: hex -> XOR with 42 -> ROT13 -> "CRYPTO IS FUN"

    const correctMessage = "CRYPTO IS FUN"

    if (decoded.trim().toUpperCase() === correctMessage) {
        return res.status(200).json({
            message: 'Correct! You successfully decoded the message!',
            flag: process.env.FLAG_CRYPTO || 'PROTON{cryp70_15_fun}'
        })
    }

    return res.status(400).json({
        message: 'Incorrect decoded message. Keep trying!'
    })
}
