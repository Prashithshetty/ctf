# PROTON CTF Challenges

A collection of 3 Capture The Flag (CTF) challenges built with Next.js and deployable on Vercel.

## 🎯 Challenges

### 1. JWT Token Manipulation (Web Security - Medium)
Exploit a weak JWT implementation to gain admin access.
- **Flag:** `PROTON{jw7_53cr375_4r3_n07_s4f3}`
- **Skills:** JWT, Web Security, Token Manipulation

### 2. ROT13 + XOR Cipher (Cryptography - Easy/Medium)
Decode a message encrypted with multiple cipher layers.
- **Flag:** `PROTON{cryp70_15_fun}`
- **Skills:** Cryptography, XOR, ROT13, Hex Decoding

### 3. Hidden Endpoint (OSINT/Web - Easy)
Discover a secret API endpoint hidden in the application.
- **Flag:** `PROTON{h1dd3n_3ndp01n75}`
- **Skills:** OSINT, Developer Tools, Network Analysis

## 🚀 Quick Start

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** to deploy your CTF challenges to Vercel.

### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

## 📁 Project Structure

```
ctf/
├── pages/
│   ├── api/
│   │   ├── jwt-challenge/
│   │   │   ├── login.js          # JWT login endpoint
│   │   │   └── verify.js         # JWT verification endpoint
│   │   ├── crypto-challenge/
│   │   │   └── decode.js         # Crypto verification endpoint
│   │   ├── stego-challenge/
│   │   │   └── verify.js         # Stego verification endpoint
│   │   └── secret/
│   │       └── [...path].js      # Hidden API endpoints
│   ├── _app.js                   # Next.js app wrapper
│   ├── index.js                  # Landing page
│   ├── jwt-challenge.js          # JWT challenge page
│   ├── crypto-challenge.js       # Crypto challenge page
│   └── stego-challenge.js        # Stego challenge page
├── styles/
│   └── globals.css               # Global styles
├── package.json
├── vercel.json
└── README.md
```

## 🎨 Features

- **Modern UI:** Cyberpunk/hacker-themed design with glowing effects
- **Responsive:** Works on all device sizes
- **Interactive:** Real-time feedback and hints
- **Educational:** Learn about web security, cryptography, and OSINT
- **Deployable:** Ready for Vercel deployment

## 🔧 Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **jsonwebtoken** - JWT handling
- **Vercel** - Deployment platform

## 🎓 Solutions & Hints

### JWT Challenge
- Decode the JWT at [jwt.io](https://jwt.io)
- Try changing the algorithm to "none"
- Or try changing the role/admin fields

### Crypto Challenge
- Convert hex to bytes
- XOR decrypt with key 42
- Apply ROT13 to the result
- The message reads: "CRYPTO IS FUN"

### Stego Challenge
- Check the browser console (F12)
- Inspect network requests
- Look at the page source code
- Try accessing `/api/secret/vault`

## 📝 Flag Format

All flags follow the format: `PROTON{l33t_sp34k_h3r3}`

The text inside the braces uses leetspeak (1337 speak) where:
- E → 3
- A → 4
- O → 0
- T → 7
- S → 5
- etc.

## 🔒 Security Note

⚠️ **These challenges contain intentional security vulnerabilities for educational purposes.**

Do not use this code in production applications. The vulnerabilities include:
- Weak JWT secrets
- Accepting "none" algorithm for JWTs
- Predictable encryption keys
- Information disclosure

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to add more challenges or improve existing ones!

---

**Happy Hacking! 🚀**
