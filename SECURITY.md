# Security Guide

## Important Security Information

### ⚠️ Private Key Protection

Your private key gives **FULL ACCESS** to your wallet. Treat it like a password to your bank account.

### ✅ What We've Done to Protect You

1. **`.env` file is in `.gitignore`**
   - This file contains your private key
   - Git will **never** upload this file
   - It's completely excluded from version control

2. **The bot only loads keys from environment variables**
   - Never hardcoded in the code
   - Never logged to console
   - Never sent anywhere

### 🔒 Security Checklist

Before sharing or uploading this code:

- [ ] ✅ `.env` file is in `.gitignore` (already done)
- [ ] Verify `.env` is not in your repository:
  ```bash
  git status
  # .env should NOT appear in the list
  ```
- [ ] Never commit your `.env` file
- [ ] Delete `.env` after use if not needed
- [ ] Never share your private key with anyone
- [ ] Never paste your private key in chat, email, or screenshots

### 🚨 If You Accidentally Committed .env

If you accidentally committed your `.env` file to Git:

1. **IMMEDIATELY**:
   - Consider your private key compromised
   - Move all funds from that wallet to a new wallet
   - Create a new wallet with a new private key

2. **Remove from Git history**:
   ```bash
   git rm --cached .env
   git commit -m "Remove .env from tracking"
   git push
   ```
   
   Note: If already pushed, the key may still be in Git history. Consider it compromised.

### ✅ Safe Practices

1. **Test First**: Always test on testnet before mainnet
2. **Small Amounts**: Test with small amounts first
3. **Verify Addresses**: Double-check contract addresses
4. **Clean Up**: Delete `.env` when done or remove private key
5. **Separate Wallets**: Consider using a separate wallet just for minting
6. **Monitor**: Check your wallet after running the bot

### 🔍 Verify .gitignore is Working

Run this command to check:

```bash
git status
```

You should **NOT** see `.env` in the output. If you do, it means `.env` is being tracked and you should remove it:

```bash
git rm --cached .env
git commit -m "Remove .env file"
```

### 📝 File Structure

```
minting-bot/
├── .env              ← NEVER commit this (in .gitignore ✅)
├── env.template      ← Safe to commit (just a template)
├── .gitignore        ← Protects .env file ✅
└── ...
```

---

**Remember: Security is your responsibility. Never share your private key!**

