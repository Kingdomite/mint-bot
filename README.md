# NFT Minting Bot

A production-ready NFT minting bot for EVM chains (Ethereum, Base, Arbitrum, Polygon) with support for FCFS mints, public mints, whitelist (Merkle proof) mints, and advanced gas management.

> 📖 **New to coding?** Check out [BEGINNER_GUIDE.md](./BEGINNER_GUIDE.md) for a step-by-step walkthrough with zero coding knowledge required!
> 
> 📡 **Need an RPC?** See [RPC_GUIDE.md](./RPC_GUIDE.md) for how to get a free private RPC (recommended for minting bots)

## Features

- ✅ Support for FCFS (First Come First Served) and public mints
- ✅ Whitelist support with Merkle proof verification
- ✅ Open mint support (no whitelist)
- ✅ Multiple mint function signatures:
  - `mint()`
  - `mint(uint256 amount)`
  - `mint(address to, uint256 amount)`
  - `mint(bytes32[] proof)`
  - Custom function names
- ✅ Pre-signed transaction preparation for instant execution
- ✅ Automatic gas escalation on failure
- ✅ Intelligent nonce management
- ✅ Retry logic with configurable attempts
- ✅ Support for both legacy and EIP-1559 gas strategies
- ✅ Timestamp-based FCFS mint detection
- ✅ Mempool and block monitoring
- ✅ Comprehensive error handling
- ✅ Security: Private keys loaded from environment variables only

## Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

## Configuration

The bot can be configured via environment variables (`.env` file). Copy `env.template` to `.env` and fill in your values:

### Required Configuration

```env
# Wallet Configuration
PRIVATE_KEY=your_private_key_here

# RPC Configuration
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/your-api-key
CHAIN_ID=1

# Contract Configuration
CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890
MINT_FUNCTION=mint
MINT_PRICE_WEI=100000000000000000
MAX_MINT_PER_WALLET=1
MINT_AMOUNT=1
```

### Optional Configuration

```env
# Whitelist Configuration (optional)
USE_WHITELIST=false
WHITELIST_ADDRESS=0x1234567890123456789012345678901234567890
MERKLE_PROOF=["0x...", "0x..."]  # JSON array format

# Timing Configuration
START_TIME=1704067200  # Unix timestamp, 0 = mint immediately

# Gas Configuration
GAS_STRATEGY=eip1559  # Options: legacy, eip1559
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

### Configuration Parameters

#### Wallet Configuration
- `PRIVATE_KEY`: Your wallet's private key (never share this!)
- **Security Note**: Never commit your `.env` file. It's already in `.gitignore`

#### RPC Configuration
- `RPC_URL`: JSON-RPC endpoint URL (Alchemy, Infura, public RPC, etc.)
- `CHAIN_ID`: Chain ID (1 = Ethereum, 8453 = Base, 42161 = Arbitrum, 137 = Polygon)

#### Contract Configuration
- `CONTRACT_ADDRESS`: The NFT contract address
- `MINT_FUNCTION`: Mint function name (e.g., `mint`, `publicMint`, `mintTo`)
- `MINT_PRICE_WEI`: Mint price in Wei (1 ETH = 1000000000000000000 Wei)
- `MAX_MINT_PER_WALLET`: Maximum mints allowed per wallet
- `MINT_AMOUNT`: Number of NFTs to mint (usually 1 for FCFS)

#### Whitelist Configuration
- `USE_WHITELIST`: Set to `true` if using whitelist
- `WHITELIST_ADDRESS`: Whitelist contract address (if different from main contract)
- `MERKLE_PROOF`: JSON array of Merkle proof hashes: `["0x...", "0x..."]`

#### Timing Configuration
- `START_TIME`: Unix timestamp when mint starts (0 = mint immediately)
  - Get timestamp: `date +%s` (Unix) or use an online converter
  - Example: `1704067200` = January 1, 2024 00:00:00 UTC

#### Gas Configuration
- `GAS_STRATEGY`: `legacy` or `eip1559` (recommended: `eip1559`)
- `PRIORITY_FEE_GWEI`: Priority fee (tip to miners/validators) in Gwei
- `MAX_FEE_PER_GAS_GWEI`: Maximum fee per gas in Gwei (EIP-1559)
- `GAS_LIMIT`: Gas limit for transaction (usually 200000-300000 for mints)
- `MAX_RETRIES`: Number of retry attempts on failure
- `RETRY_DELAY_MS`: Delay between retries in milliseconds

#### Monitoring Configuration
- `BLOCK_CHECK_INTERVAL_MS`: How often to check blockchain (milliseconds)
- `POLL_RPC`: Enable RPC polling for mint readiness (`true`/`false`)

## Usage

1. Configure your `.env` file with the required parameters
2. Run the bot:

```bash
npm start
```

The bot will:
1. Initialize and validate configuration
2. Connect to the RPC endpoint
3. Monitor for mint start conditions
4. Prepare the mint transaction
5. Execute the mint when ready
6. Output transaction hash and status

### Example Output

```
[INFO] === NFT Minting Bot Starting ===
[INFO] Initializing minting bot...
[INFO] Connected to RPC: https://eth-mainnet.g.alchemy.com/v2/...
[INFO] Wallet address: 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
[INFO] Contract address: 0x1234567890123456789012345678901234567890
[INFO] Initial nonce: 42
[SUCCESS] Bot initialized successfully
[INFO] Starting contract monitoring...
[INFO] Mint starts at 2024-01-01T00:00:00.000Z
[INFO] Waiting 3600 seconds...
[SUCCESS] Start time reached at block 18500000
[SUCCESS] Mint conditions met, preparing transaction...
[INFO] Preparing mint transaction...
[SUCCESS] Transaction prepared successfully
[INFO] Executing mint transaction (attempt 1/4)...
[SUCCESS] Transaction sent: 0xabc123def456...
[INFO] Waiting for confirmation...
[SUCCESS] Transaction confirmed in block 18500001
[SUCCESS] Gas used: 185432
[SUCCESS] Mint executed successfully!
[INFO] Transaction hash: 0xabc123def456...
[SUCCESS] === Mint Successful ===
```

## Adapting to Different NFT Contracts

Different NFT contracts use different mint function signatures. The bot automatically detects common patterns, but you may need to customize:

### Common Mint Function Patterns

1. **Simple Mint**
   ```
   mint() external payable
   ```
   Set: `MINT_FUNCTION=mint`

2. **Amount-based Mint**
   ```
   mint(uint256 amount) external payable
   ```
   Set: `MINT_FUNCTION=mint` and `MINT_AMOUNT=1`

3. **Address-based Mint**
   ```
   mint(address to, uint256 amount) external
   ```
   Set: `MINT_FUNCTION=mintTo` (or update code for your contract)

4. **Whitelist Mint with Merkle Proof**
   ```
   mint(bytes32[] proof) external payable
   ```
   Set: `USE_WHITELIST=true`, `MERKLE_PROOF=["0x...", "0x..."]`

5. **Public Mint**
   ```
   publicMint(uint256 amount) external payable
   ```
   Set: `MINT_FUNCTION=publicMint`

### Custom Function Support

For contracts with non-standard function names, you can:

1. **Option 1**: Use the function name directly if it follows common patterns
   ```
   MINT_FUNCTION=yourCustomMintFunction
   ```

2. **Option 2**: Modify `src/utils/mint.js` to add your specific function signature

### Contract ABI

The bot uses a minimal ABI that covers common mint functions. For contracts with custom functions:

1. Create a `contracts/` directory
2. Add your contract ABI as `contracts/nft-abi.json`
3. Modify `src/index.js` to load your custom ABI:

```javascript
import { readFileSync } from 'fs';
const customABI = JSON.parse(readFileSync('./contracts/nft-abi.json', 'utf8'));
this.contract = new ethers.Contract(contractAddress, customABI, this.wallet);
```

## Chain-Specific Notes

### Ethereum Mainnet
```env
CHAIN_ID=1
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY
```

### Base
```env
CHAIN_ID=8453
RPC_URL=https://base-mainnet.g.alchemy.com/v2/YOUR_KEY
```

### Arbitrum
```env
CHAIN_ID=42161
RPC_URL=https://arb-mainnet.g.alchemy.com/v2/YOUR_KEY
```

### Polygon
```env
CHAIN_ID=137
RPC_URL=https://polygon-mainnet.g.alchemy.com/v2/YOUR_KEY
```

## Gas Strategy Recommendations

### EIP-1559 (Recommended)
- Better fee predictability
- Separate base fee and priority fee
- Recommended for most chains
```env
GAS_STRATEGY=eip1559
PRIORITY_FEE_GWEI=2-5
MAX_FEE_PER_GAS_GWEI=50-200
```

### Legacy
- Simple gas price model
- May be required for some older chains
```env
GAS_STRATEGY=legacy
```

## Merkle Proof Generation

For whitelist mints, you need to generate your Merkle proof. Common methods:

1. **Using the project's script** (if provided)
2. **Using a Merkle tree library** (e.g., `merkletreejs`)
3. **From the project's website/UI** (check if they provide proof)

Format: JSON array of hex strings
```env
MERKLE_PROOF=["0x1234...", "0x5678...", "0x9abc..."]
```

## Troubleshooting

### "Insufficient balance"
- Ensure your wallet has enough ETH for mint price + gas fees
- Gas fees can spike during high network activity

### "Transaction underpriced"
- Increase `PRIORITY_FEE_GWEI` and `MAX_FEE_PER_GAS_GWEI`
- Network congestion may require higher fees

### "Nonce too low"
- The bot automatically manages nonces, but if you see this error:
  - Wait a few seconds and retry
  - Or restart the bot to refresh nonce

### "Function not found"
- Verify `MINT_FUNCTION` matches the contract's function name
- Check contract ABI if using custom functions
- Ensure contract address is correct

### "Mint has not started"
- Verify `START_TIME` timestamp is correct
- Check contract's `mintStarted()` or `startTime()` if available

### "Contract is paused"
- The contract has paused minting
- Wait for contract owner to unpause

## Security Best Practices

1. **Never share your private key**
   - Private keys are loaded from `.env` only
   - `.env` is in `.gitignore`

2. **Use environment variables**
   - Never hardcode private keys or sensitive data

3. **Test on testnets first**
   - Always test configuration on testnet before mainnet

4. **Monitor transactions**
   - Check transaction status on block explorers
   - Verify mint was successful

5. **Use reputable RPC providers**
   - Alchemy, Infura, QuickNode are recommended
   - Public RPCs may have rate limits

## Error Handling

The bot includes comprehensive error handling:

- **Recoverable errors**: Automatically retried (nonce, gas, network issues)
- **Non-recoverable errors**: Logged and bot stops (validation failures, insufficient balance)
- **Retry logic**: Configurable retries with gas escalation
- **Graceful shutdown**: Handles SIGINT/SIGTERM signals

## Development

### Project Structure

```
minting-bot/
├── src/
│   ├── index.js              # Main bot script
│   └── utils/
│       ├── config.js         # Configuration loader
│       ├── gas.js            # Gas estimation utilities
│       ├── mint.js           # Mint function handlers
│       └── logger.js         # Logging utility
├── .env                      # Your configuration (copy from env.template)
├── env.template              # Configuration template
├── config.example.json       # Alternative JSON config (not used by default)
├── package.json
├── .gitignore
└── README.md
```

### Adding Custom Features

The code is modular and well-commented. Key areas to modify:

- **`src/utils/mint.js`**: Add custom mint function signatures
- **`src/utils/gas.js`**: Customize gas estimation logic
- **`src/index.js`**: Main bot logic and state management

## License

MIT License - Use at your own risk. This is educational software.

## Disclaimer

This bot is for educational and tooling purposes. Always:
- Test on testnets first
- Verify contract addresses and function signatures
- Understand the risks of on-chain transactions
- Never use for exploits or malicious purposes
- Use at your own risk

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review contract documentation
3. Verify your configuration
4. Test with a small transaction first

---

**Happy Minting! 🚀**

