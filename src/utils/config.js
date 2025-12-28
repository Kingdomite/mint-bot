/**
 * Configuration loader and validator
 * Loads configuration from .env file and optional JSON config
 */

import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

/**
 * Load configuration from environment variables
 */
export function loadConfig() {
  const config = {
    wallet: {
      privateKey: process.env.PRIVATE_KEY || '',
      privateKeys: parsePrivateKeys(process.env.PRIVATE_KEYS || ''),
    },
    rpc: {
      url: process.env.RPC_URL || '',
      chainId: parseInt(process.env.CHAIN_ID || '1', 10),
    },
    contract: {
      address: process.env.CONTRACT_ADDRESS || '',
      mintFunction: process.env.MINT_FUNCTION || 'mint',
      mintPrice: process.env.MINT_PRICE_WEI || '0',
      maxMintPerWallet: parseInt(process.env.MAX_MINT_PER_WALLET || '1', 10),
      mintAmount: parseInt(process.env.MINT_AMOUNT || '1', 10),
    },
    whitelist: {
      enabled: process.env.USE_WHITELIST === 'true',
      address: process.env.WHITELIST_ADDRESS || null,
      merkleProof: parseMerkleProof(process.env.MERKLE_PROOF || '[]'),
    },
    timing: {
      startTime: parseInt(process.env.START_TIME || '0', 10),
    },
    gas: {
      strategy: process.env.GAS_STRATEGY || 'eip1559',
      priorityFeeGwei: parseFloat(process.env.PRIORITY_FEE_GWEI || '2'),
      maxFeePerGasGwei: parseFloat(process.env.MAX_FEE_PER_GAS_GWEI || '100'),
      gasLimit: parseInt(process.env.GAS_LIMIT || '200000', 10),
      maxRetries: parseInt(process.env.MAX_RETRIES || '3', 10),
      retryDelayMs: parseInt(process.env.RETRY_DELAY_MS || '1000', 10),
    },
    monitoring: {
      blockCheckIntervalMs: parseInt(process.env.BLOCK_CHECK_INTERVAL_MS || '500', 10),
      pollRpc: process.env.POLL_RPC !== 'false',
    },
  };

  // Validate required fields
  validateConfig(config);

  return config;
}

/**
 * Parse multiple private keys from comma-separated string
 */
function parsePrivateKeys(keysStr) {
  if (!keysStr || keysStr.trim() === '') {
    return [];
  }
  return keysStr.split(',').map(k => k.trim()).filter(k => k.length > 0);
}

/**
 * Parse Merkle proof from JSON string
 */
function parseMerkleProof(proofStr) {
  try {
    const proof = JSON.parse(proofStr);
    return Array.isArray(proof) ? proof : [];
  } catch (e) {
    return [];
  }
}

/**
 * Validate configuration
 */
function validateConfig(config) {
  const errors = [];

  // Check if either single private key or multiple private keys are provided
  const hasSingleKey = config.wallet.privateKey && config.wallet.privateKey !== 'your_private_key_here';
  const hasMultipleKeys = config.wallet.privateKeys && config.wallet.privateKeys.length > 0;
  
  if (!hasSingleKey && !hasMultipleKeys) {
    errors.push('PRIVATE_KEY or PRIVATE_KEYS is required');
  }

  if (!config.rpc.url || config.rpc.url.includes('your-api-key')) {
    errors.push('RPC_URL is required');
  }

  if (!config.contract.address || config.contract.address === '0x1234567890123456789012345678901234567890') {
    errors.push('CONTRACT_ADDRESS is required');
  }

  if (!config.rpc.chainId || config.rpc.chainId <= 0) {
    errors.push('CHAIN_ID is required and must be > 0');
  }

  if (config.gas.strategy !== 'legacy' && config.gas.strategy !== 'eip1559') {
    errors.push('GAS_STRATEGY must be either "legacy" or "eip1559"');
  }

  if (errors.length > 0) {
    throw new Error(`Configuration errors:\n${errors.join('\n')}`);
  }
}

