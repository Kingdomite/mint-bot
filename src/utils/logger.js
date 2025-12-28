/**
 * Simple logging utility
 * Never logs sensitive information like private keys
 */

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

export const logger = {
  info: (message) => {
    console.log(`${colors.cyan}[INFO]${colors.reset} ${message}`);
  },
  
  success: (message) => {
    console.log(`${colors.green}[SUCCESS]${colors.reset} ${message}`);
  },
  
  warning: (message) => {
    console.log(`${colors.yellow}[WARNING]${colors.reset} ${message}`);
  },
  
  error: (message) => {
    console.error(`${colors.red}[ERROR]${colors.reset} ${message}`);
  },
  
  debug: (message) => {
    if (process.env.DEBUG === 'true') {
      console.log(`${colors.blue}[DEBUG]${colors.reset} ${message}`);
    }
  },
};

