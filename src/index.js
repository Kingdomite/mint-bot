/**
 * NFT Minting Bot - Main Entry Point
 * Production-ready NFT minting bot for EVM chains
 * 
 * Features:
 * - FCFS and public mint support
 * - Whitelist (Merkle proof) and open mints
 * - Pre-signed transaction preparation
 * - Automatic gas escalation on failure
 * - Nonce management
 * - Retry logic and error handling
 */

import { ethers } from 'ethers';
import { loadConfig } from './utils/config.js';
import { estimateOptimalGas, escalateGas } from './utils/gas.js';
import { getMintTransaction, validateMintConditions } from './utils/mint.js';
import { logger } from './utils/logger.js';

class MintingBot {
  constructor(config) {
    this.config = config;
    this.provider = null;
    this.wallet = null;
    this.contract = null;
    this.isRunning = false;
    this.lastNonce = null;
    this.preparedTx = null;
  }

  /**
   * Initialize bot - connect to RPC and setup wallet/contract
   */
  async initialize() {
    try {
      const walletLabel = this.walletIndex ? `[Wallet #${this.walletIndex}] ` : '';
      logger.info(`${walletLabel}Initializing minting bot...`);

      // Initialize provider
      this.provider = new ethers.JsonRpcProvider(this.config.rpc.url);
      await this.provider.getNetwork();
      logger.info(`${walletLabel}Connected to RPC: ${this.config.rpc.url}`);

      // Initialize wallet
      this.wallet = new ethers.Wallet(this.config.wallet.privateKey, this.provider);
      logger.info(`${walletLabel}Wallet address: ${this.wallet.address}`);

      // Initialize contract (using minimal ABI for common mint functions)
      const contractAddress = this.config.contract.address;
      const abi = this.getContractABI();
      this.contract = new ethers.Contract(contractAddress, abi, this.wallet);
      logger.info(`${walletLabel}Contract address: ${contractAddress}`);

      // Get initial nonce
      this.lastNonce = await this.provider.getTransactionCount(this.wallet.address, 'pending');
      logger.info(`${walletLabel}Initial nonce: ${this.lastNonce}`);

      // Validate mint conditions
      const validation = await validateMintConditions(
        this.contract,
        this.wallet.address,
        this.config
      );

      if (validation.warnings.length > 0) {
        validation.warnings.forEach(warning => logger.warning(`${walletLabel}${warning}`));
      }

      if (!validation.isValid) {
        validation.errors.forEach(error => logger.error(`${walletLabel}${error}`));
        throw new Error('Mint conditions validation failed');
      }

      logger.success(`${walletLabel}Bot initialized successfully`);
    } catch (error) {
      const walletLabel = this.walletIndex ? `[Wallet #${this.walletIndex}] ` : '';
      logger.error(`${walletLabel}Initialization failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get contract ABI with common mint functions
   * Note: This is a minimal ABI. For production, use the full contract ABI
   */
  getContractABI() {
    return [
      'function mint() external payable',
      'function mint(uint256 amount) external payable',
      'function mint(address to, uint256 amount) external',
      'function mint(bytes32[] proof) external payable',
      'function publicMint(uint256 amount) external payable',
      'function mintTo(address to, uint256 amount) external',
      'function mintWithProof(bytes32[] proof, uint256 amount) external payable',
      'function paused() external view returns (bool)',
      'function mintStarted() external view returns (bool)',
      'function startTime() external view returns (uint256)',
      'function balanceOf(address owner) external view returns (uint256)',
      'function totalSupply() external view returns (uint256)',
    ];
  }

  /**
   * Monitor contract for mint conditions
   * Checks block timestamp and waits for start time
   */
  async monitorContract() {
    logger.info('Starting contract monitoring...');

    if (this.config.timing.startTime > 0) {
      const startTime = this.config.timing.startTime;
      const currentTime = Math.floor(Date.now() / 1000);
      
      if (currentTime < startTime) {
        const waitTime = startTime - currentTime;
        logger.info(`Mint starts at ${new Date(startTime * 1000).toISOString()}`);
        logger.info(`Waiting ${waitTime} seconds...`);

        // Wait until start time
        while (Date.now() / 1000 < startTime && this.isRunning) {
          await this.sleep(1000);
        }

        if (!this.isRunning) {
          return;
        }
      }
    } else {
      // No start time configured - monitor contract state
      logger.info('No start time configured. Monitoring contract state...');
      logger.info('Bot will mint as soon as contract allows minting.');
    }

    // Poll blockchain for mint readiness
    if (this.config.monitoring.pollRpc) {
      await this.pollUntilReady();
    }

    logger.success('Mint conditions met, preparing transaction...');
  }

  /**
   * Poll blockchain until mint is ready
   * Checks both configured start time and contract state
   */
  async pollUntilReady() {
    let lastBlockNumber = 0;

    while (this.isRunning) {
      try {
        const block = await this.provider.getBlock('latest');
        
        if (block.number !== lastBlockNumber) {
          lastBlockNumber = block.number;

          // Check configured start time (if set)
          if (this.config.timing.startTime > 0) {
            if (block.timestamp >= this.config.timing.startTime) {
              logger.success(`Start time reached at block ${block.number}`);
              break;
            }
          } else {
            // No start time specified - check contract state instead
            const contractReady = await this.checkContractMintReady();
            if (contractReady) {
              logger.success(`Contract mint is ready at block ${block.number}`);
              break;
            }
          }
        }

        await this.sleep(this.config.monitoring.blockCheckIntervalMs);
      } catch (error) {
        logger.error(`Error polling blockchain: ${error.message}`);
        await this.sleep(1000);
      }
    }
  }

  /**
   * Check if contract mint is ready by querying contract state
   * @returns {Promise<boolean>} True if mint is ready
   */
  async checkContractMintReady() {
    try {
      // Check if contract has mintStarted() function
      try {
        const mintStarted = await this.contract.mintStarted();
        if (mintStarted) {
          return true;
        }
        return false;
      } catch (e) {
        // Contract doesn't have mintStarted(), try startTime()
        try {
          const contractStartTime = await this.contract.startTime();
          const currentTime = Math.floor(Date.now() / 1000);
          if (contractStartTime && BigInt(contractStartTime) <= BigInt(currentTime)) {
            return true;
          }
          return false;
        } catch (e2) {
          // Contract doesn't have start time check either
          // If no start time configured, assume mint is ready
          return true;
        }
      }
    } catch (error) {
      // If we can't check contract state, assume not ready and continue waiting
      return false;
    }
  }

  /**
   * Prepare mint transaction (pre-sign)
   */
  async prepareMintTransaction() {
    try {
      logger.info('Preparing mint transaction...');

      // Get current nonce
      const nonce = await this.provider.getTransactionCount(this.wallet.address, 'pending');
      this.lastNonce = nonce;

      // Prepare mint parameters
      const mintParams = {
        amount: this.config.contract.mintAmount,
        recipient: this.config.whitelist.enabled ? this.wallet.address : null,
        merkleProof: this.config.whitelist.enabled ? this.config.whitelist.merkleProof : null,
        value: this.config.contract.mintPrice,
      };

      // Get mint transaction data
      const txRequest = await getMintTransaction(
        this.contract,
        this.config.contract.mintFunction,
        mintParams
      );

      // Estimate optimal gas
      const gasParams = await estimateOptimalGas(
        this.provider,
        this.config.gas.strategy,
        this.config.gas
      );

      // Combine transaction data with gas parameters
      this.preparedTx = {
        ...txRequest,
        ...gasParams,
        nonce,
      };

      logger.success('Transaction prepared successfully');
      logger.debug(`Gas params: ${JSON.stringify(gasParams, (k, v) => typeof v === 'bigint' ? v.toString() : v)}`);
    } catch (error) {
      logger.error(`Failed to prepare transaction: ${error.message}`);
      throw error;
    }
  }

  /**
   * Execute mint transaction with retry logic
   */
  async executeMint() {
    let retries = 0;
    let lastError = null;
    let currentGas = { ...this.preparedTx };

    while (retries <= this.config.gas.maxRetries && this.isRunning) {
      try {
        logger.info(`Executing mint transaction (attempt ${retries + 1}/${this.config.gas.maxRetries + 1})...`);

        // Update nonce for retry
        if (retries > 0) {
          const latestNonce = await this.provider.getTransactionCount(this.wallet.address, 'pending');
          currentGas.nonce = latestNonce;
          // Escalate gas for retry
          currentGas = escalateGas(currentGas, this.config.gas.strategy);
          logger.info('Gas escalated for retry');
        }

        // Send transaction
        const tx = await this.wallet.sendTransaction(currentGas);
        logger.success(`Transaction sent: ${tx.hash}`);
        logger.info(`Waiting for confirmation...`);

        // Wait for transaction receipt
        const receipt = await tx.wait();
        
        if (receipt.status === 1) {
          logger.success(`Transaction confirmed in block ${receipt.blockNumber}`);
          logger.success(`Gas used: ${receipt.gasUsed.toString()}`);
          return {
            success: true,
            txHash: tx.hash,
            receipt,
          };
        } else {
          throw new Error('Transaction failed (status = 0)');
        }

      } catch (error) {
        lastError = error;
        retries++;

        // Check if error is recoverable
        if (this.isRecoverableError(error)) {
          if (retries <= this.config.gas.maxRetries) {
            logger.warning(`Transaction failed: ${error.message}`);
            logger.info(`Retrying in ${this.config.gas.retryDelayMs}ms...`);
            await this.sleep(this.config.gas.retryDelayMs);
          }
        } else {
          // Non-recoverable error, stop retrying
          logger.error(`Non-recoverable error: ${error.message}`);
          break;
        }
      }
    }

    return {
      success: false,
      error: lastError?.message || 'Max retries exceeded',
    };
  }

  /**
   * Check if error is recoverable (can retry)
   */
  isRecoverableError(error) {
    const recoverableMessages = [
      'nonce',
      'replacement',
      'gas',
      'underpriced',
      'insufficient funds',
      'timeout',
      'network',
    ];

    const errorMsg = error.message.toLowerCase();
    return recoverableMessages.some(msg => errorMsg.includes(msg));
  }

  /**
   * Handle transaction lifecycle
   */
  async handleTransaction() {
    try {
      // Prepare transaction
      await this.prepareMintTransaction();

      // Execute mint
      const result = await this.executeMint();

      if (result.success) {
        logger.success('Mint executed successfully!');
        logger.info(`Transaction hash: ${result.txHash}`);
        return result;
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      logger.error(`Transaction handling failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Main run function
   */
  async run() {
    try {
      this.isRunning = true;
      
      // Initialize
      await this.initialize();

      // Monitor contract
      await this.monitorContract();

      // Handle transaction
      const result = await this.handleTransaction();

      this.isRunning = false;
      return result;
    } catch (error) {
      this.isRunning = false;
      logger.error(`Bot execution failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Stop the bot
   */
  stop() {
    this.isRunning = false;
    logger.info('Bot stopped');
  }

  /**
   * Sleep utility
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Main execution
async function main() {
  try {
    logger.info('=== NFT Minting Bot Starting ===');
    
    // Load configuration
    const config = loadConfig();
    
    // Determine which wallets to use
    const privateKeys = config.wallet.privateKeys.length > 0 
      ? config.wallet.privateKeys 
      : [config.wallet.privateKey];
    
    logger.info(`Using ${privateKeys.length} wallet(s) for minting`);
    
    // Create bot instances for each wallet
    const bots = privateKeys.map((privateKey, index) => {
      const botConfig = { ...config };
      botConfig.wallet.privateKey = privateKey;
      const bot = new MintingBot(botConfig);
      bot.walletIndex = index + 1; // For logging purposes
      return bot;
    });
    
    // Handle graceful shutdown for all bots
    const shutdownHandler = () => {
      logger.info('Received shutdown signal, stopping all bots...');
      bots.forEach(bot => bot.stop());
      process.exit(0);
    };
    
    process.on('SIGINT', shutdownHandler);
    process.on('SIGTERM', shutdownHandler);

    // Run all bots in parallel
    const results = await Promise.allSettled(
      bots.map(async (bot, index) => {
        try {
          logger.info(`Starting bot for wallet #${bot.walletIndex}...`);
          const result = await bot.run();
          return { walletIndex: bot.walletIndex, ...result };
        } catch (error) {
          logger.error(`Wallet #${bot.walletIndex} failed: ${error.message}`);
          return { walletIndex: bot.walletIndex, success: false, error: error.message };
        }
      })
    );
    
    // Summary of results
    logger.info('\n=== Minting Summary ===');
    let successCount = 0;
    let failCount = 0;
    
    results.forEach((result, index) => {
      if (result.status === 'fulfilled' && result.value.success) {
        successCount++;
        logger.success(`Wallet #${result.value.walletIndex}: SUCCESS - TX: ${result.value.txHash}`);
      } else {
        failCount++;
        const error = result.status === 'rejected' ? result.reason : result.value.error;
        logger.error(`Wallet #${index + 1}: FAILED - ${error}`);
      }
    });
    
    logger.info(`\nTotal: ${successCount} successful, ${failCount} failed`);
    
    if (successCount > 0) {
      logger.success('=== At Least One Mint Successful ===');
      process.exit(0);
    } else {
      logger.error('=== All Mints Failed ===');
      process.exit(1);
    }
  } catch (error) {
    logger.error(`Fatal error: ${error.message}`);
    process.exit(1);
  }
}

// Run main function (this file is the entry point)
main();

export { MintingBot };

