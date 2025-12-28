# Quick Start Guide

## 🚀 Fastest Way to Get Started

### 1. Install Node.js
- Go to https://nodejs.org/
- Download and install the LTS version

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Your .env File
```bash
# Copy the template
cp env.template .env

# Edit .env with your information
# (Open in a text editor)
```

### 4. Fill in Required Values in .env:
- `PRIVATE_KEY` - Your wallet private key
- `RPC_URL` - Your RPC endpoint (get free one from Alchemy.com)
- `CHAIN_ID` - 1 (Ethereum), 8453 (Base), 42161 (Arbitrum), or 137 (Polygon)
- `CONTRACT_ADDRESS` - NFT contract address
- `MINT_PRICE_WEI` - Mint price in Wei (use https://eth-converter.com/)
- `START_TIME` - Unix timestamp (use https://www.epochconverter.com/) or 0 for immediate

### 5. Run the Bot
```bash
npm start
```

---

## ⚠️ Security Check Before Pushing to Git

**ALWAYS verify your .env file is protected before pushing to Git:**

```bash
# Check if .env is being tracked
git status

# If .env appears, it's NOT protected!
# Remove it from tracking:
git rm --cached .env
git commit -m "Remove .env file"
```

**✅ You should see:** `.env` does NOT appear in `git status` output

---

## 📚 Need More Help?

- **Complete beginner?** → Read [BEGINNER_GUIDE.md](./BEGINNER_GUIDE.md)
- **Security concerns?** → Read [SECURITY.md](./SECURITY.md)
- **Technical details?** → Read [README.md](./README.md)

---

## ✅ Pre-Flight Checklist

Before running the bot:

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created and configured
- [ ] Private key added to `.env`
- [ ] Contract address is correct
- [ ] Wallet has enough ETH (mint price + gas)
- [ ] Start time is correct (or set to 0)
- [ ] `.env` is NOT in `git status` (security check)

---

**Ready to mint! 🎨**

