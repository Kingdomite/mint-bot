# Contract Monitoring Mode

## Overview

The bot can monitor the contract state and mint **immediately when the contract opens**, without needing to know the exact start time!

## How It Works

When you set `START_TIME=0`, the bot will:

1. **Check the contract's mint state** by calling contract functions like:
   - `mintStarted()` - Returns true/false if mint has started
   - `startTime()` - Returns the contract's start timestamp

2. **Poll the blockchain** every 500ms (default) to check if mint is ready

3. **Mint immediately** as soon as the contract allows it

## Configuration

### Simple: Just Set START_TIME to 0

```env
START_TIME=0
```

That's it! The bot will automatically monitor the contract.

### Example .env Configuration

```env
# Wallet Configuration
PRIVATE_KEY=0xYOUR_PRIVATE_KEY

# RPC Configuration
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR-KEY
CHAIN_ID=1

# Contract Configuration
CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890
MINT_FUNCTION=mint
MINT_PRICE_WEI=80000000000000000
MAX_MINT_PER_WALLET=1
MINT_AMOUNT=1

# Timing Configuration
START_TIME=0  ← This enables contract monitoring mode!

# ... rest of config
```

## When to Use This

✅ **Use `START_TIME=0` (Contract Monitoring) when:**
- You don't know the exact start time
- The project might open mint early/late
- You want the bot to react instantly when contract opens
- The contract has `mintStarted()` or `startTime()` functions
- You're setting up the bot ahead of time

✅ **Use `START_TIME=timestamp` when:**
- You know the exact start time
- You want the bot to wait for a specific time
- You want more predictable timing
- You want to minimize RPC calls (more efficient)

## How the Bot Checks Contract State

The bot checks in this order:

1. **First**: Tries `contract.mintStarted()`
   - If this function exists and returns `true` → Mint is ready!

2. **Second**: Tries `contract.startTime()`
   - If this function exists, compares it to current time
   - If contract start time ≤ current time → Mint is ready!

3. **Fallback**: If neither function exists
   - The bot will proceed immediately (since `START_TIME=0` means "mint now")

## Expected Behavior

When you run the bot with `START_TIME=0`:

```
[INFO] === NFT Minting Bot Starting ===
[INFO] Initializing minting bot...
[INFO] Connected to RPC: ...
[INFO] Wallet address: 0x...
[SUCCESS] Bot initialized successfully
[INFO] Starting contract monitoring...
[INFO] No start time configured. Monitoring contract state...
[INFO] Bot will mint as soon as contract allows minting.
[INFO] Checking contract state... (polling every 500ms)
[SUCCESS] Contract mint is ready at block 18500000
[SUCCESS] Mint conditions met, preparing transaction...
[INFO] Preparing mint transaction...
[SUCCESS] Transaction sent: 0xabc123...
```

## Benefits

1. **No Need for Exact Timestamp** - Works even if you don't know the start time
2. **React Instantly** - Mints as soon as contract opens
3. **Handles Early/Late Opens** - If contract opens early/late, bot adapts
4. **Set It and Forget It** - Start the bot early, it will wait for the contract

## Limitations

⚠️ **Note**: This only works if the contract has one of these functions:
- `mintStarted()` function that returns boolean
- `startTime()` function that returns a timestamp

If the contract doesn't have these functions, the bot will proceed immediately (which is fine if mint is already open).

## Comparison: START_TIME Options

| Setting | Behavior |
|---------|----------|
| `START_TIME=0` | Monitors contract state, mints when contract allows |
| `START_TIME=1705324800` | Waits for specific timestamp, then mints |
| Mint already open + `START_TIME=0` | Mints immediately |

## Tips

1. **Start the bot early** - You can run it hours before mint opens, it will wait
2. **Check contract functions** - Verify your contract has `mintStarted()` or `startTime()` in its ABI
3. **Monitor logs** - Watch the bot's output to see when it detects mint is ready
4. **Combine with known time** - If you know approximate time, you can still use a timestamp for efficiency

## Troubleshooting

**Q: Bot says "Contract mint is ready" immediately but mint hasn't started**
A: The contract might not have `mintStarted()` or `startTime()` functions. Consider using a specific `START_TIME` timestamp instead.

**Q: Bot keeps waiting forever**
A: Check if the contract actually has `mintStarted()` or `startTime()` functions. You might need to add them to the contract ABI.

**Q: Can I use both START_TIME and contract monitoring?**
A: Yes! If you set a `START_TIME`, the bot will wait for that time first, then check contract state. This is more efficient.

---

**This is the best option if you want the bot to automatically detect when mint opens! 🚀**

