# Complete Beginner's Guide to Using the NFT Minting Bot

This guide is designed for people with **ZERO coding knowledge**. We'll walk through everything step by step.

---

## 📋 Table of Contents
1. [What You Need Before Starting](#what-you-need-before-starting)
2. [Installing Required Software](#installing-required-software)
3. [Setting Up the Bot Files](#setting-up-the-bot-files)
4. [Getting Your Information](#getting-your-information)
5. [Configuring the Bot](#configuring-the-bot)
6. [Running the Bot](#running-the-bot)
7. [Understanding the Output](#understanding-the-output)
8. [Troubleshooting](#troubleshooting)

---

## What You Need Before Starting

Before you begin, make sure you have:

1. ✅ **A computer** (Mac, Windows, or Linux)
2. ✅ **Internet connection**
3. ✅ **A crypto wallet** with ETH (or native token for your chain)
4. ✅ **The mint details** from the NFT project:
   - Contract address
   - Mint price
   - Mint start time
   - Mint function name (usually just "mint")
   - Whitelist proof (if you're whitelisted)

---

## Installing Required Software

### Step 1: Install Node.js

The bot needs Node.js to run. Here's how to install it:

#### For Mac:
1. Go to https://nodejs.org/
2. Click the big green "LTS" download button (this stands for "Long Term Support" - it's the stable version)
3. Open the downloaded file and follow the installation wizard
4. Click "Next" through all the steps
5. When it says "Installation Complete", click "Close"

#### For Windows:
1. Go to https://nodejs.org/
2. Click the big green "LTS" download button
3. Run the downloaded `.msi` file
4. Follow the installation wizard (just click "Next" through everything)
5. Restart your computer when it asks

#### Verify Installation:
1. Open **Terminal** (Mac) or **Command Prompt** (Windows)
   - Mac: Press `Cmd + Space`, type "Terminal", press Enter
   - Windows: Press `Windows key`, type "cmd", press Enter
2. Type this command and press Enter:
   ```bash
   node --version
   ```
3. You should see a version number like `v18.17.0` or similar
   - ✅ If you see a number, you're good to go!
   - ❌ If you see an error, Node.js isn't installed correctly - try again

---

## Setting Up the Bot Files

### Step 2: Get the Bot Files

1. **Download or clone** the bot folder to your computer
2. **Open the folder** where you saved it

### Step 3: Open Terminal in the Bot Folder

You need to open a terminal window in the bot's folder.

#### For Mac:
1. Right-click on the bot folder
2. Hold the `Option` key on your keyboard
3. You'll see "Open in Terminal" appear in the menu - click it

OR

1. Open Terminal (Cmd + Space, type "Terminal")
2. Type: `cd ` (with a space after "cd")
3. Drag the bot folder from Finder into the Terminal window
4. Press Enter

#### For Windows:
1. Open the bot folder in File Explorer
2. Click in the address bar at the top
3. Type `cmd` and press Enter
   - This opens Command Prompt in that folder

### Step 4: Install Bot Dependencies

In the terminal window, type this command and press Enter:

```bash
npm install
```

**What this does:** This downloads all the code libraries the bot needs to work.

**What you'll see:**
- It will download files (this takes 30 seconds to 2 minutes)
- You'll see a bunch of text scrolling
- When it's done, you'll see your command prompt again (the `>` or `$` symbol)
- If you see errors in red, something went wrong - check the Troubleshooting section

✅ **Success looks like:** A bunch of text, then your command prompt returns with no errors

---

## Getting Your Information

Now you need to gather information to configure the bot. Let's get each piece:

### A. Your Wallet Private Key ⚠️ **KEEP THIS SECRET!**

**WARNING: Your private key gives FULL access to your wallet. Never share it with anyone!**

#### How to get it (MetaMask example):

1. Open MetaMask browser extension
2. Click the three dots menu (⋮) next to your account
3. Click "Account details"
4. Click "Show private key"
5. Enter your MetaMask password
6. **Copy the private key** (it looks like: `0x1234567890abcdef...`)
   - Save it somewhere safe temporarily (we'll delete it after)
   - **DO NOT share this with anyone!**

#### Alternative Method (any wallet):
- Most wallets have an "Export Private Key" option in settings
- If you can't find it, Google: "[Your Wallet Name] export private key"

---

### B. RPC URL (Blockchain Connection)

The bot needs to connect to the blockchain. You need an RPC endpoint.

#### ⚡ Recommended: Private RPC (Free, much better for minting!)

**Why private RPC?**
- ✅ Faster - Critical for FCFS mints
- ✅ More reliable - Won't fail during busy times
- ✅ Higher rate limits - Better for bots
- ✅ Free - Takes only 2-3 minutes to set up

**How to get one (Alchemy - Recommended):**

1. **Go to https://www.alchemy.com/**
2. **Click "Sign Up"** (it's free!)
3. **Create an account** (email signup is easiest)
4. **Create a new app**:
   - Click "Create App"
   - Choose your network (Ethereum, Base, Arbitrum, Polygon)
   - Give it a name (like "NFT Minting Bot")
   - Click "Create"
5. **Copy your API key**:
   - Click on your newly created app
   - Look for "API Key" or "HTTP" section
   - Copy the URL that looks like: `https://eth-mainnet.g.alchemy.com/v2/YOUR-KEY-HERE`
   - **This is your RPC URL!**

📖 **For detailed step-by-step instructions, see [RPC_GUIDE.md](./RPC_GUIDE.md)**

#### Alternative: Public RPC (Not recommended for minting)
Public RPCs are slower and less reliable. Only use if you're just testing:
- **Ethereum**: `https://eth.llamarpc.com`
- **Base**: `https://base.llamarpc.com`
- **Arbitrum**: `https://arb1.arbitrum.io/rpc`
- **Polygon**: `https://polygon.llamarpc.com`

---

### C. Chain ID

This tells the bot which blockchain to use:

- **Ethereum**: `1`
- **Base**: `8453`
- **Arbitrum**: `42161`
- **Polygon**: `137`

---

### D. NFT Contract Details

Get these from the NFT project's announcement (Discord, Twitter, website):

1. **Contract Address**: Looks like `0x1234...5678`
2. **Mint Price**: The cost to mint (e.g., 0.08 ETH)
3. **Mint Function**: Usually just `mint` (check project docs if different)
4. **Start Time**: When minting opens (usually a date/time)

#### Converting Mint Price to Wei:

1 ETH = 1,000,000,000,000,000,000 Wei (that's 18 zeros)

**Quick calculator:**
- 0.01 ETH = `10000000000000000`
- 0.05 ETH = `50000000000000000`
- 0.08 ETH = `80000000000000000`
- 0.1 ETH = `100000000000000000`
- 1 ETH = `1000000000000000000`

**Easy way:** Use this website: https://eth-converter.com/
- Enter your ETH amount
- Copy the "Wei" number

#### Converting Start Time to Unix Timestamp:

1. Go to https://www.epochconverter.com/
2. Enter the date/time when mint starts
3. Copy the "Unix Timestamp" number (the 10-digit number)

**Example:** January 15, 2024 at 2:00 PM UTC = `1705324800`

---

### E. Whitelist Proof (If Applicable)

**Only needed if you're on the whitelist!**

1. Check the NFT project's website or Discord
2. They usually provide a tool to generate your proof
3. Enter your wallet address
4. Copy the proof they give you (looks like: `["0xabc...", "0xdef...", ...]`)

---

## Configuring the Bot

Now we'll set up the bot's configuration file.

### Step 5: Create the .env File

1. In the bot folder, find the file named `env.template`
2. **Copy** this file and name the copy `.env`
   - On Mac: Right-click → Duplicate, then rename to `.env`
   - On Windows: Copy the file, paste it, rename to `.env`
   - **Important:** The file must be named exactly `.env` (with the dot at the start!)

### Step 6: Edit the .env File

Open the `.env` file in a text editor:

- **Mac**: Right-click → Open With → TextEdit
- **Windows**: Right-click → Open With → Notepad

**DO NOT use Microsoft Word or similar - use a plain text editor!**

### Step 7: Fill in Your Information

Replace the placeholder values with your actual information. Here's what each line means:

```env
# Wallet Configuration
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE          ← Paste your private key

# RPC Configuration
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR-KEY    ← Your RPC URL
CHAIN_ID=1                                               ← Your chain ID (1, 8453, etc.)

# Contract Configuration
CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890    ← NFT contract address
MINT_FUNCTION=mint                                             ← Usually just "mint"
MINT_PRICE_WEI=80000000000000000                              ← Mint price in Wei
MAX_MINT_PER_WALLET=1                                         ← How many you can mint
MINT_AMOUNT=1                                                 ← How many to mint

# Whitelist Configuration (only if whitelisted)
USE_WHITELIST=false                                           ← true if whitelisted
WHITELIST_ADDRESS=                                            ← Leave empty if not needed
MERKLE_PROOF=[]                                               ← Your proof if whitelisted

# Timing Configuration
START_TIME=1705324800                                         ← Unix timestamp, or 0 to monitor contract state

# Gas Configuration (you usually don't need to change these)
GAS_STRATEGY=eip1559
PRIORITY_FEE_GWEI=2
MAX_FEE_PER_GAS_GWEI=100
GAS_LIMIT=200000
MAX_RETRIES=3
RETRY_DELAY_MS=1000

# Monitoring Configuration
BLOCK_CHECK_INTERVAL_MS=500
POLL_RPC=true

# Debug
DEBUG=false
```

**Important Rules:**
- ✅ **DO NOT** put quotes around values (unless it's already there like `[]`)
- ✅ **DO NOT** leave spaces around the `=` sign
- ✅ **DO NOT** delete any lines - if you don't need it, leave it as is

**Example of CORRECT format:**
```env
PRIVATE_KEY=0xabc123def456...
```

**Example of WRONG format:**
```env
PRIVATE_KEY = 0xabc123def456...    ❌ (has spaces)
PRIVATE_KEY="0xabc123def456..."    ❌ (has quotes)
```

### Step 8: Save the File

1. Save the `.env` file
2. **Double-check** that all your values are correct
3. Make sure your wallet has enough ETH for:
   - The mint price
   - Plus extra for gas fees (at least 0.01-0.02 ETH extra is safe)

---

## Running the Bot

### Step 9: Start the Bot

1. Make sure your terminal is still in the bot folder (see Step 3 if not)
2. Type this command and press Enter:

```bash
npm start
```

**What happens:**
- The bot will start running
- You'll see messages appear on screen
- It will connect to the blockchain
- If there's a start time set, it will wait until that time
- When ready, it will execute the mint

### Step 10: Watch the Bot Run

You'll see output like this:

```
[INFO] === NFT Minting Bot Starting ===
[INFO] Initializing minting bot...
[INFO] Connected to RPC: https://eth-mainnet.g.alchemy.com/v2/...
[INFO] Wallet address: 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
[INFO] Contract address: 0x1234567890123456789012345678901234567890
[SUCCESS] Bot initialized successfully
[INFO] Starting contract monitoring...
[INFO] Mint starts at 2024-01-15T14:00:00.000Z
[INFO] Waiting 3600 seconds...
```

**What to watch for:**
- ✅ Green `[SUCCESS]` messages = Good!
- ⚠️ Yellow `[WARNING]` messages = Usually okay, but read them
- ❌ Red `[ERROR]` messages = Problem - check Troubleshooting

---

## Understanding the Output

### Success Messages:

```
[SUCCESS] Transaction sent: 0xabc123def456...
[INFO] Waiting for confirmation...
[SUCCESS] Transaction confirmed in block 18500001
[SUCCESS] Mint executed successfully!
```

**This means:** ✅ Your mint was successful! The transaction hash is your proof.

### Common Messages:

- `[INFO] Waiting X seconds...` - Bot is waiting for mint to start (normal!)
- `[INFO] Preparing transaction...` - Bot is getting ready to mint
- `[INFO] Executing mint transaction (attempt 1/4)...` - Bot is trying to mint
- `[WARNING] Transaction failed: ...` - Bot will retry automatically

---

## Troubleshooting

### Problem: "Command not found: npm"

**Solution:** Node.js isn't installed. Go back to Step 1.

---

### Problem: "Configuration errors: PRIVATE_KEY is required"

**Solution:** 
1. Make sure you created the `.env` file (not just `env.template`)
2. Check that you filled in your private key
3. Make sure there are no quotes around the value
4. Make sure there are no spaces around the `=`

---

### Problem: "Insufficient balance"

**Solution:**
1. Check your wallet balance
2. You need: mint price + gas fees (add extra 0.01-0.02 ETH for safety)
3. Transfer more ETH to your wallet if needed

---

### Problem: "Transaction underpriced"

**Solution:**
1. Open your `.env` file
2. Increase the gas values:
   - Change `PRIORITY_FEE_GWEI=2` to `PRIORITY_FEE_GWEI=5` or higher
   - Change `MAX_FEE_PER_GAS_GWEI=100` to `MAX_FEE_PER_GAS_GWEI=200` or higher
3. Save and try again

---

### Problem: "Function not found"

**Solution:**
1. Check the NFT project's documentation
2. The mint function might be named differently (like `publicMint`, `mintNFT`, etc.)
3. Update `MINT_FUNCTION=` in your `.env` file
4. Common alternatives: `publicMint`, `mintNFT`, `mintTo`

---

### Problem: Bot says "Mint has not started yet"

**Solution:**
1. Check your `START_TIME` value
2. Make sure you converted the time correctly to Unix timestamp
3. Or set `START_TIME=0` to mint immediately (if mint is already open)

---

### Problem: "Nonce too low" or similar transaction errors

**Solution:**
1. Wait 10-30 seconds
2. The bot will retry automatically
3. If it keeps failing, restart the bot

---

### Problem: Bot keeps failing after many attempts

**Solutions to try:**
1. **Check your wallet balance** - Make sure you have enough ETH
2. **Increase gas fees** - See "Transaction underpriced" above
3. **Verify contract address** - Make sure it's correct
4. **Check mint function name** - Might be wrong
5. **Verify start time** - Mint might not be open yet
6. **Check if you're whitelisted** - If required, make sure `USE_WHITELIST=true` and proof is correct

---

## After Successful Mint

1. **Copy the transaction hash** (the long hex string starting with `0x`)
2. **Check on a block explorer:**
   - Ethereum: https://etherscan.io/tx/YOUR-TX-HASH
   - Base: https://basescan.org/tx/YOUR-TX-HASH
   - Arbitrum: https://arbiscan.io/tx/YOUR-TX-HASH
   - Polygon: https://polygonscan.com/tx/YOUR-TX-HASH
3. **Verify your NFT** appears in your wallet
4. **Delete your `.env` file** or at least remove the private key for security

---

## Safety Tips

1. ⚠️ **NEVER share your `.env` file or private key with anyone**
2. ✅ The `.env` file is already in `.gitignore` (so it won't be uploaded to Git)
3. ✅ Delete your private key from `.env` after you're done
4. ✅ Test with a small amount first if possible
5. ✅ Always verify the contract address is correct
6. ✅ Use testnet first if you're unsure (practice run)

---

## Quick Reference: Common Values

### Chain IDs:
- Ethereum: `1`
- Base: `8453`
- Arbitrum: `42161`
- Polygon: `137`

### Common Mint Prices (in Wei):
- 0.01 ETH = `10000000000000000`
- 0.05 ETH = `50000000000000000`
- 0.08 ETH = `80000000000000000`
- 0.1 ETH = `100000000000000000`
- 0.5 ETH = `500000000000000000`
- 1 ETH = `1000000000000000000`

### Unix Timestamp Converter:
- Website: https://www.epochconverter.com/
- Enter date/time → Copy the 10-digit number

---

## Need More Help?

1. **Check the main README.md** for technical details
2. **Review your `.env` file** - most issues are configuration problems
3. **Verify all addresses and values** are correct
4. **Test on a testnet first** to practice

---

**Good luck with your mint! 🚀**

Remember: Always test with small amounts first, and never share your private key!

