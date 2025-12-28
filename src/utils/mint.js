/**
 * Mint function signature handlers
 * Supports various common NFT mint function patterns
 */

/**
 * Get the appropriate mint function call based on signature
 * @param {Contract} contract - Ethers contract instance
 * @param {string} mintFunction - Function name (e.g., 'mint', 'publicMint')
 * @param {Object} params - Mint parameters
 * @returns {Promise<Object>} Transaction request object
 */
export async function getMintTransaction(contract, mintFunction, params) {
  const { 
    amount = 1, 
    recipient = null, 
    merkleProof = null,
    value = null 
  } = params;

  // Prepare transaction data
  let txRequest;

  try {
    switch (mintFunction.toLowerCase()) {
      case 'mint':
        // Handle different mint() signatures
        if (merkleProof && Array.isArray(merkleProof) && merkleProof.length > 0) {
          // mint(bytes32[] proof)
          txRequest = await contract.mint.populateTransaction(merkleProof);
        } else if (amount > 1) {
          // mint(uint256 amount)
          txRequest = await contract.mint.populateTransaction(amount);
        } else {
          // mint()
          txRequest = await contract.mint.populateTransaction();
        }
        break;

      case 'publicmint':
      case 'public_mint':
        // publicMint(uint256 amount)
        txRequest = await contract.publicMint.populateTransaction(amount);
        break;

      case 'mintto':
      case 'mint_to':
        // mint(address to, uint256 amount)
        if (!recipient) {
          throw new Error('Recipient address required for mintTo');
        }
        txRequest = await contract.mintTo.populateTransaction(recipient, amount);
        break;

      case 'mintwithproof':
      case 'mint_with_proof':
        // mintWithProof(bytes32[] proof, uint256 amount)
        if (!merkleProof || !Array.isArray(merkleProof) || merkleProof.length === 0) {
          throw new Error('Merkle proof required for mintWithProof');
        }
        txRequest = await contract.mintWithProof.populateTransaction(merkleProof, amount);
        break;

      default:
        // Try to call the function with amount as parameter
        // This handles custom function names
        const contractFunction = contract[mintFunction];
        if (!contractFunction) {
          throw new Error(`Function ${mintFunction} not found on contract`);
        }
        
        if (merkleProof && Array.isArray(merkleProof) && merkleProof.length > 0) {
          // Try with proof and amount
          txRequest = await contractFunction.populateTransaction(merkleProof, amount);
        } else {
          // Try with just amount
          txRequest = await contractFunction.populateTransaction(amount);
        }
    }

    // Add value if mint price is specified
    if (value !== null && BigInt(value) > 0n) {
      txRequest.value = BigInt(value);
    }

    return txRequest;
  } catch (error) {
    throw new Error(`Failed to prepare mint transaction: ${error.message}`);
  }
}

/**
 * Validate mint conditions before execution
 * @param {Contract} contract - Ethers contract instance
 * @param {string} walletAddress - Wallet address
 * @param {Object} config - Configuration object
 * @returns {Promise<Object>} Validation result
 */
export async function validateMintConditions(contract, walletAddress, config) {
  const checks = {
    isValid: true,
    errors: [],
    warnings: [],
  };

  try {
    // Check if contract is paused (if contract has paused() function)
    try {
      const paused = await contract.paused();
      if (paused) {
        checks.isValid = false;
        checks.errors.push('Contract is paused');
      }
    } catch (e) {
      // Contract doesn't have paused() function, skip
    }

    // Check if mint has started (if contract has mintStarted() or startTime())
    try {
      const mintStarted = await contract.mintStarted();
      if (!mintStarted) {
        checks.isValid = false;
        checks.errors.push('Mint has not started yet');
      }
    } catch (e) {
      // Try startTime()
      try {
        const startTime = await contract.startTime();
        const currentTime = Math.floor(Date.now() / 1000);
        if (startTime && BigInt(startTime) > BigInt(currentTime)) {
          checks.isValid = false;
          checks.errors.push('Mint start time has not been reached');
        }
      } catch (e2) {
        // Contract doesn't have start time check, skip
      }
    }

    // Check if wallet has already minted max amount
    try {
      const mintedAmount = await contract.balanceOf(walletAddress);
      if (BigInt(mintedAmount) >= BigInt(config.contract.maxMintPerWallet)) {
        checks.isValid = false;
        checks.errors.push(`Wallet has already minted maximum amount (${config.contract.maxMintPerWallet})`);
      }
    } catch (e) {
      // Contract doesn't have balanceOf() or different function name, skip
      checks.warnings.push('Could not check mint balance');
    }

    // Check if enough ETH for mint price
    try {
      const provider = contract.provider;
      const balance = await provider.getBalance(walletAddress);
      const requiredValue = BigInt(config.contract.mintPrice) + BigInt(200000) * BigInt(100) * BigInt(1e9); // Mint price + estimated gas
      
      if (balance < requiredValue) {
        checks.isValid = false;
        checks.errors.push('Insufficient balance for mint + gas');
      }
    } catch (e) {
      checks.warnings.push('Could not check wallet balance');
    }

  } catch (error) {
    checks.warnings.push(`Validation error: ${error.message}`);
  }

  return checks;
}

