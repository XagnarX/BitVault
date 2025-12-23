// Network configuration and utilities

export interface NetworkInfo {
  name: string;
  shortName: string;
  color: string;
}

// Common network chain IDs
export const NETWORKS: Record<number, NetworkInfo> = {
  1: {
    name: 'Ethereum Mainnet',
    shortName: 'Ethereum',
    color: 'text-blue-400',
  },
  5: {
    name: 'Goerli Testnet',
    shortName: 'Goerli',
    color: 'text-yellow-400',
  },
  11155111: {
    name: 'Sepolia Testnet',
    shortName: 'Sepolia',
    color: 'text-purple-400',
  },
  56: {
    name: 'BNB Smart Chain',
    shortName: 'BSC',
    color: 'text-yellow-400',
  },
  97: {
    name: 'BNB Testnet',
    shortName: 'BSC Testnet',
    color: 'text-yellow-400',
  },
  137: {
    name: 'Polygon Mainnet',
    shortName: 'Polygon',
    color: 'text-purple-400',
  },
  80001: {
    name: 'Mumbai Testnet',
    shortName: 'Mumbai',
    color: 'text-purple-400',
  },
  42161: {
    name: 'Arbitrum One',
    shortName: 'Arbitrum',
    color: 'text-blue-400',
  },
  421613: {
    name: 'Arbitrum Goerli',
    shortName: 'Arb Goerli',
    color: 'text-blue-400',
  },
  10: {
    name: 'Optimism',
    shortName: 'Optimism',
    color: 'text-red-400',
  },
  420: {
    name: 'Optimism Goerli',
    shortName: 'OP Goerli',
    color: 'text-red-400',
  },
};

/**
 * Get network information by chain ID
 */
export function getNetworkInfo(chainId: number | null): NetworkInfo {
  if (!chainId || !NETWORKS[chainId]) {
    return {
      name: 'Unknown Network',
      shortName: chainId ? `Chain ${chainId}` : 'Unknown',
      color: 'text-gray-400',
    };
  }
  return NETWORKS[chainId];
}

/**
 * Check if network is a testnet
 */
export function isTestnet(chainId: number | null): boolean {
  if (!chainId) return false;
  
  const testnets = [5, 11155111, 97, 80001, 421613, 420];
  return testnets.includes(chainId);
}

/**
 * Format network display with emoji indicator
 */
export function formatNetworkDisplay(chainId: number | null): string {
  const info = getNetworkInfo(chainId);
  const prefix = isTestnet(chainId) ? '🧪 ' : '🌐 ';
  return `${prefix}${info.shortName}`;
}
