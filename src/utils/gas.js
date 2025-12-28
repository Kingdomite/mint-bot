/**
 * Gas estimation and optimization utilities
 * Handles both legacy and EIP-1559 gas strategies
 */

/**
 * Estimate optimal gas settings based on strategy
 * @param {Object} provider - Ethers provider
 * @param {string} strategy - 'legacy' or 'eip1559'
 * @param {Object} config - Gas configuration
 * @returns {Promise<Object>} Gas parameters
 */
export async function estimateOptimalGas(provider, strategy, config) {
  const feeData = await provider.getFeeData();

  if (strategy === 'legacy') {
    // Legacy transaction - add 20% buffer to current gas price
    const gasPrice = feeData.gasPrice;
    
    return {
      gasPrice: gasPrice ? gasPrice + (gasPrice * 20n / 100n) : undefined,
      gasLimit: config.gasLimit,
    };
  } else {
    // EIP-1559 transaction
    // Priority fee (tip to miners/validators) - use config value or default
    const priorityFeePerGas = BigInt(Math.floor(config.priorityFeeGwei * 1e9));
    
    // Get base fee from feeData (or estimate from maxFeePerGas if available)
    // Note: feeData.maxFeePerGas is usually baseFee + priorityFee already
    // We'll use it as a reference and ensure our maxFee is sufficient
    const suggestedMaxFee = feeData.maxFeePerGas || 0n;
    
    // Calculate maxFeePerGas: use config value or calculate from base + priority
    // If config provides maxFeePerGasGwei, use that; otherwise use suggested + buffer
    let maxFeePerGas;
    if (config.maxFeePerGasGwei > 0) {
      maxFeePerGas = BigInt(Math.floor(config.maxFeePerGasGwei * 1e9));
    } else {
      // Add 20% buffer to suggested max fee
      maxFeePerGas = suggestedMaxFee > 0n 
        ? suggestedMaxFee + (suggestedMaxFee * 20n / 100n)
        : priorityFeePerGas + BigInt(Math.floor(30 * 1e9)); // Default 30 gwei base if no data
    }
    
    // Ensure maxFeePerGas is at least baseFee + priorityFee
    // For safety, if maxFeePerGas is less than priorityFee + 20 gwei, increase it
    const minMaxFee = priorityFeePerGas + BigInt(Math.floor(20 * 1e9)); // At least 20 gwei base
    if (maxFeePerGas < minMaxFee) {
      maxFeePerGas = minMaxFee;
    }

    return {
      maxFeePerGas: maxFeePerGas,
      maxPriorityFeePerGas: priorityFeePerGas,
      gasLimit: config.gasLimit,
    };
  }
}

/**
 * Escalate gas for retry (increase by 20%)
 * @param {Object} previousGas - Previous gas parameters
 * @param {string} strategy - 'legacy' or 'eip1559'
 * @returns {Object} Escalated gas parameters
 */
export function escalateGas(previousGas, strategy) {
  if (strategy === 'legacy' && previousGas.gasPrice) {
    return {
      ...previousGas,
      gasPrice: previousGas.gasPrice + (previousGas.gasPrice * 20n / 100n),
    };
  } else if (strategy === 'eip1559') {
    return {
      ...previousGas,
      maxFeePerGas: previousGas.maxFeePerGas 
        ? previousGas.maxFeePerGas + (previousGas.maxFeePerGas * 20n / 100n)
        : undefined,
      maxPriorityFeePerGas: previousGas.maxPriorityFeePerGas
        ? previousGas.maxPriorityFeePerGas + (previousGas.maxPriorityFeePerGas * 20n / 100n)
        : undefined,
    };
  }
  return previousGas;
}

/**
 * Convert Gwei to Wei
 * @param {number} gwei - Value in Gwei
 * @returns {bigint} Value in Wei
 */
export function gweiToWei(gwei) {
  return BigInt(Math.floor(gwei * 1e9));
}

