# RPC Guide: Private vs Public RPC

## What is an RPC?

RPC (Remote Procedure Call) is how your bot connects to the blockchain. Think of it as your bot's "internet connection" to Ethereum, Base, Arbitrum, etc.

---

## Private RPC vs Public RPC

### Public RPC (Free, but limited)
**Examples:**
- `https://eth.llamarpc.com`
- `https://eth.publicnode.com`
- `https://rpc.ankr.com/eth`

**Pros:**
- ✅ Free
- ✅ No signup required
- ✅ Quick to use

**Cons:**
- ❌ **Rate limits** - Can be slow during high activity
- ❌ **Shared with everyone** - Traffic spikes affect you
- ❌ **Less reliable** - May go down during busy periods
- ❌ **Slower** - Higher latency
- ❌ **Not ideal for minting bots** - Can cause delays

### Private RPC (Free tier available, much better)
**Examples:**
- Alchemy: `https://eth-mainnet.g.alchemy.com/v2/YOUR-KEY`
- Infura: `https://mainnet.infura.io/v3/YOUR-KEY`
- QuickNode: `https://YOUR-ENDPOINT.quiknode.pro/YOUR-KEY`

**Pros:**
- ✅ **Higher rate limits** - Can handle more requests
- ✅ **Better reliability** - More stable during high activity
- ✅ **Lower latency** - Faster responses
- ✅ **Dedicated infrastructure** - Not shared with as many users
- ✅ **Better for minting bots** - Faster execution
- ✅ **Free tier available** - No cost for basic usage
- ✅ **Monitoring dashboard** - See your usage

**Cons:**
- ❌ Requires signup (but free!)
- ❌ Takes 2-3 minutes to set up

---

## ⚡ Recommendation: Use Private RPC for Minting Bots

**For minting bots, private RPC is MUCH better because:**
1. Speed matters - Every millisecond counts in FCFS mints
2. Reliability matters - You don't want RPC failures during mint
3. Rate limits matter - Bots make many requests quickly

**Public RPC can cause:**
- Delayed transactions
- Failed requests during busy times
- Missing the mint window

---

## 🆓 How to Get a Free Private RPC

### Option 1: Alchemy (Recommended) ⭐

**Best for:** Most users, great free tier, easy setup

**Step 1:** Go to https://www.alchemy.com/

**Step 2:** Click "Sign Up" (it's free!)

**Step 3:** Create an account
- Email signup is easiest
- Or use Google/GitHub

**Step 4:** Create a new app
- Click "Create App" or "Get Started"
- Choose your network:
  - **Ethereum** → Select "Ethereum"
  - **Base** → Select "Base"
  - **Arbitrum** → Select "Arbitrum"
  - **Polygon** → Select "Polygon"
- Give it a name (e.g., "NFT Minting Bot")
- Choose "Production" or "Development" (doesn't matter for free tier)

**Step 5:** Get your API key
- Click on your newly created app
- Look for "API Key" or "HTTP" section
- Copy the URL that looks like:
  ```
  https://eth-mainnet.g.alchemy.com/v2/YOUR-API-KEY-HERE
  ```
- **This is your RPC URL!**

**Free Tier Limits:**
- 300 million compute units per month
- More than enough for minting bots
- No credit card required

---

### Option 2: Infura

**Best for:** Alternative option, also very popular

**Step 1:** Go to https://www.infura.io/

**Step 2:** Click "Get Started for Free"

**Step 3:** Create an account
- Email or GitHub signup

**Step 4:** Create a new project
- Click "Create New Key"
- Choose your network (Ethereum, Base, etc.)
- Give it a name

**Step 5:** Get your endpoint
- Copy the URL that looks like:
  ```
  https://mainnet.infura.io/v3/YOUR-PROJECT-ID
  ```

**Free Tier Limits:**
- 100,000 requests per day
- Usually enough for minting bots

---

### Option 3: QuickNode

**Best for:** Multiple chains, good performance

**Step 1:** Go to https://www.quicknode.com/

**Step 2:** Sign up for free

**Step 3:** Create an endpoint
- Choose your network
- Copy your endpoint URL

**Free Tier:**
- Limited free tier available
- Good performance

---

## 📝 How to Use Your Private RPC in the Bot

### Step 1: Copy Your RPC URL

After getting your API key, you'll have a URL like:
```
https://eth-mainnet.g.alchemy.com/v2/abc123xyz456...
```

### Step 2: Add to Your .env File

Open your `.env` file and update the `RPC_URL`:

```env
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR-API-KEY-HERE
```

**Important:** Replace `YOUR-API-KEY-HERE` with your actual API key!

### Step 3: Save and Test

Save your `.env` file and run the bot. It should connect successfully!

---

## 🔐 Security: Keep Your API Key Safe

**Important Notes:**
1. ✅ Your API key is **NOT as sensitive** as your private key
2. ✅ But still don't share it publicly
3. ✅ If exposed, someone could use your rate limits
4. ✅ You can regenerate keys in Alchemy/Infura dashboard

**What to do:**
- ✅ Keep it in `.env` file (already protected by `.gitignore`)
- ✅ Don't commit it to Git (`.env` is already excluded)
- ✅ Regenerate it if you accidentally share it

---

## 🌐 RPC URLs by Network

### Ethereum Mainnet

**Alchemy:**
```
https://eth-mainnet.g.alchemy.com/v2/YOUR-API-KEY
```

**Infura:**
```
https://mainnet.infura.io/v3/YOUR-PROJECT-ID
```

**Public (not recommended):**
```
https://eth.llamarpc.com
```

---

### Base

**Alchemy:**
```
https://base-mainnet.g.alchemy.com/v2/YOUR-API-KEY
```

**Infura:**
```
https://base-mainnet.infura.io/v3/YOUR-PROJECT-ID
```

**Public:**
```
https://base.llamarpc.com
```

---

### Arbitrum

**Alchemy:**
```
https://arb-mainnet.g.alchemy.com/v2/YOUR-API-KEY
```

**Infura:**
```
https://arbitrum-mainnet.infura.io/v3/YOUR-PROJECT-ID
```

**Public:**
```
https://arb1.arbitrum.io/rpc
```

---

### Polygon

**Alchemy:**
```
https://polygon-mainnet.g.alchemy.com/v2/YOUR-API-KEY
```

**Infura:**
```
https://polygon-mainnet.infura.io/v3/YOUR-PROJECT-ID
```

**Public:**
```
https://polygon.llamarpc.com
```

---

## 📊 Comparison Table

| Feature | Public RPC | Private RPC (Free) |
|---------|-----------|-------------------|
| Cost | Free | Free |
| Signup Required | No | Yes (2 minutes) |
| Rate Limits | Low | High |
| Reliability | Medium | High |
| Speed | Slower | Faster |
| Best For | Testing | Production/Minting |
| Monitoring | No | Yes |

---

## ✅ Quick Setup Checklist

- [ ] Sign up for Alchemy (or Infura)
- [ ] Create a new app/project
- [ ] Select your network (Ethereum, Base, etc.)
- [ ] Copy your API key/endpoint URL
- [ ] Add it to `.env` file as `RPC_URL=...`
- [ ] Save and test the bot

---

## 💡 Pro Tips

1. **Use Alchemy** - Best free tier, easiest setup
2. **Create separate keys** - One for each project/network
3. **Monitor usage** - Check your dashboard if bot seems slow
4. **Keep backup** - Note your API key somewhere safe
5. **Free tier is enough** - No need to pay for minting bots

---

## ❓ Troubleshooting

**Q: My bot says "Failed to connect to RPC"**
A: Check that your RPC_URL is correct and includes your API key

**Q: "Rate limit exceeded"**
A: You're using too many requests. Use private RPC or wait a bit

**Q: Can I use the same API key for multiple bots?**
A: Yes, but monitor your usage to stay within free tier limits

**Q: Is it really free?**
A: Yes! Free tiers are generous enough for minting bots

**Q: What if I exceed free tier limits?**
A: Usually just slower, not blocked. Check your provider's dashboard

---

## 🎯 Bottom Line

**For minting bots: Use Private RPC (Alchemy recommended)**

✅ **Takes 2-3 minutes to set up**
✅ **100% free**
✅ **Much better performance**
✅ **More reliable**
✅ **Worth the small setup time!**

**Recommended:** Sign up for Alchemy right now - it's the easiest and best option for minting bots! 🚀

---

**Get started:** https://www.alchemy.com/

