'use client';

import { useState, useEffect, useCallback } from 'react';

// Wallet types
export type WalletType = 'unisat' | 'okx' | 'wizz';

// Declare wallet types
declare global {
  interface Window {
    unisat?: any;
    okxwallet?: {
      bitcoin?: any;
    };
    wizz?: any;
  }
}

export interface BTCWalletState {
  account: string | null;
  balance: number | null;
  network: string | null; // 'livenet' or 'testnet'
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  walletType: WalletType | null;
}

// Helper function to parse balance from different wallet APIs
const parseBalance = (balanceInfo: any): number | null => {
  console.log('[parseBalance] Raw balance info:', balanceInfo);
  console.log('[parseBalance] Type of balance info:', typeof balanceInfo);
  
  try {
    // Case 1: balanceInfo is a number (direct satoshi value)
    if (typeof balanceInfo === 'number') {
      console.log('[parseBalance] Direct number format:', balanceInfo);
      return balanceInfo / 100000000;
    }
    
    // Case 2: balanceInfo is an object with total property
    if (balanceInfo && typeof balanceInfo === 'object') {
      // Try different property names
      const satoshis = balanceInfo.total ?? 
                      balanceInfo.confirmed ?? 
                      balanceInfo.balance ?? 
                      balanceInfo.amount ?? 
                      null;
      
      console.log('[parseBalance] Extracted satoshis:', satoshis);
      
      if (typeof satoshis === 'number') {
        const btcValue = satoshis / 100000000;
        console.log('[parseBalance] Converted to BTC:', btcValue);
        return btcValue;
      }
      
      // If object has both confirmed and unconfirmed
      if (typeof balanceInfo.confirmed === 'number' && typeof balanceInfo.unconfirmed === 'number') {
        const total = balanceInfo.confirmed + balanceInfo.unconfirmed;
        console.log('[parseBalance] Sum of confirmed + unconfirmed:', total);
        return total / 100000000;
      }
    }
    
    console.error('[parseBalance] Unable to parse balance from:', balanceInfo);
    return null;
  } catch (error) {
    console.error('[parseBalance] Error parsing balance:', error);
    return null;
  }
};

export function useBTCWallet() {
  const [walletState, setWalletState] = useState<BTCWalletState>({
    account: null,
    balance: null,
    network: null,
    isConnected: false,
    isConnecting: false,
    error: null,
    walletType: null,
  });

  // Get wallet instance by type
  const getWalletInstance = useCallback((type: WalletType) => {
    switch (type) {
      case 'unisat':
        return window.unisat;
      case 'okx':
        return window.okxwallet?.bitcoin;
      case 'wizz':
        return window.wizz;
      default:
        return null;
    }
  }, []);

  // Check if wallet is installed
  const isWalletInstalled = useCallback((type: WalletType): boolean => {
    if (typeof window === 'undefined') return false;
    const wallet = getWalletInstance(type);
    return wallet !== undefined && wallet !== null;
  }, [getWalletInstance]);

  // Get wallet download URL
  const getWalletURL = (type: WalletType): string => {
    switch (type) {
      case 'unisat':
        return 'https://unisat.io/';
      case 'okx':
        return 'https://www.okx.com/web3';
      case 'wizz':
        return 'https://wizzwallet.io/';
      default:
        return '';
    }
  };

  // Connect to specific wallet
  const connectWallet = useCallback(async (type: WalletType) => {
    if (!isWalletInstalled(type)) {
      const walletName = type.charAt(0).toUpperCase() + type.slice(1);
      setWalletState(prev => ({
        ...prev,
        error: `Please install ${walletName} Wallet to use this feature`,
      }));
      window.open(getWalletURL(type), '_blank');
      return;
    }

    const wallet = getWalletInstance(type);
    if (!wallet) {
      setWalletState(prev => ({
        ...prev,
        error: 'Wallet not found',
      }));
      return;
    }

    try {
      setWalletState(prev => ({ ...prev, isConnecting: true, error: null }));

      // Request account access
      const accounts = await wallet.requestAccounts();

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found');
      }

      // Get balance with enhanced error handling
      console.log('[useBTCWallet] Fetching balance...');
      const balanceInfo = await wallet.getBalance();
      const balance = parseBalance(balanceInfo);
      
      if (balance === null) {
        console.error('[useBTCWallet] ❌ Failed to parse balance');
        throw new Error('Failed to get balance from wallet');
      }
      
      console.log('[useBTCWallet] ✅ Successfully parsed balance:', balance, 'BTC');

      // Get network (try to detect, fallback to livenet)
      let network = 'livenet';
      try {
        const networkInfo = await wallet.getNetwork();
        network = networkInfo || 'livenet';
      } catch (error) {
        // Some wallets may not support getNetwork(), fallback to livenet
        console.log('Network detection not supported, assuming livenet');
      }

      setWalletState({
        account: accounts[0],
        balance: balance,
        network: network,
        isConnected: true,
        isConnecting: false,
        error: null,
        walletType: type,
      });

      // Save wallet type to localStorage
      localStorage.setItem('selected_wallet_type', type);

      console.log(`✅ ${type} wallet connected:`, accounts[0]);
      console.log(`📊 Balance: ${balance} BTC`);
      console.log(`🌐 Network: ${network}`);
      
      // Refresh page to ensure all data is loaded
      setTimeout(() => {
        console.log('🔄 Refreshing page...');
        window.location.reload();
      }, 800);
    } catch (error) {
      console.error(`Error connecting to ${type}:`, error);
      setWalletState(prev => ({
        ...prev,
        isConnecting: false,
        error: error instanceof Error ? error.message : 'Failed to connect wallet',
      }));
    }
  }, [isWalletInstalled, getWalletInstance]);

  // Send BTC transaction
  const sendBTC = useCallback(async (toAddress: string, amount: number) => {
    if (!walletState.isConnected || !walletState.walletType) {
      throw new Error('Wallet not connected');
    }

    const wallet = getWalletInstance(walletState.walletType);
    if (!wallet) {
      throw new Error('Wallet not found');
    }

    try {
      // Convert BTC to satoshis
      const satoshis = Math.floor(amount * 100000000);

      // Send transaction
      const txid = await wallet.sendBitcoin(toAddress, satoshis, {
        feeRate: 10, // sat/vB
      });

      console.log('✅ BTC sent, txid:', txid);
      return txid;
    } catch (error) {
      console.error('Error sending BTC:', error);
      throw error;
    }
  }, [walletState.isConnected, walletState.walletType, getWalletInstance]);

  // Sign message
  const signMessage = useCallback(async (message: string) => {
    if (!walletState.isConnected || !walletState.walletType) {
      throw new Error('Wallet not connected');
    }

    const wallet = getWalletInstance(walletState.walletType);
    if (!wallet) {
      throw new Error('Wallet not found');
    }

    try {
      const signature = await wallet.signMessage(message);
      return signature;
    } catch (error) {
      console.error('Error signing message:', error);
      throw error;
    }
  }, [walletState.isConnected, walletState.walletType, getWalletInstance]);

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    console.log('[useBTCWallet] Disconnecting wallet...');

    // Clear all wallet-related data from localStorage
    localStorage.removeItem('selected_wallet_type');
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('wallet_address');

    setWalletState({
      account: null,
      balance: null,
      network: null,
      isConnected: false,
      isConnecting: false,
      error: null,
      walletType: null,
    });

    console.log('✅ Wallet disconnected and auth cleared');

    // Refresh page to clear all state
    setTimeout(() => {
      console.log('🔄 Refreshing page...');
      window.location.reload();
    }, 500);
  }, []);

  // Format address for display
  const formatAddress = useCallback((address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }, []);

  // Check if already connected on mount
  useEffect(() => {
    const savedWalletType = localStorage.getItem('selected_wallet_type') as WalletType | null;

    if (!savedWalletType || !isWalletInstalled(savedWalletType)) return;

    const checkConnection = async () => {
      try {
        const wallet = getWalletInstance(savedWalletType);
        if (!wallet) return;

        const accounts = await wallet.getAccounts();

        if (accounts && accounts.length > 0) {
          console.log('[useBTCWallet] Reconnecting - fetching balance...');
          const balanceInfo = await wallet.getBalance();
          const balance = parseBalance(balanceInfo);
          
          if (balance === null) {
            console.error('[useBTCWallet] ❌ Failed to parse balance on reconnect');
            return; // Skip reconnection if balance fails
          }
          
          console.log('[useBTCWallet] ✅ Reconnect BTC balance:', balance);

          // Get network
          let network = 'livenet';
          try {
            const networkInfo = await wallet.getNetwork();
            network = networkInfo || 'livenet';
            console.log('[useBTCWallet] Detected network:', network);
          } catch (error) {
            console.log('Network detection not supported, assuming livenet');
          }

          setWalletState({
            account: accounts[0],
            balance: balance,
            network: network,
            isConnected: true,
            isConnecting: false,
            error: null,
            walletType: savedWalletType,
          });
          
          console.log('[useBTCWallet] State updated - balance should be:', balance);
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    };

    checkConnection();
  }, [isWalletInstalled, getWalletInstance]);

  // Listen for account changes
  useEffect(() => {
    if (!walletState.walletType || !walletState.isConnected) return;

    const wallet = getWalletInstance(walletState.walletType);
    if (!wallet || !wallet.on) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (!accounts || accounts.length === 0) {
        disconnectWallet();
      } else {
        setWalletState(prev => ({
          ...prev,
          account: accounts[0],
          isConnected: true,
        }));

        // Refresh balance and network
        console.log('[useBTCWallet] Account changed - refreshing balance...');
        wallet.getBalance().then((balanceInfo: any) => {
          const balance = parseBalance(balanceInfo);
          
          if (balance === null) {
            console.error('[useBTCWallet] ❌ Failed to parse balance on account change');
            return;
          }
          
          console.log('[useBTCWallet] ✅ Account change BTC balance:', balance);
          setWalletState(prev => ({
            ...prev,
            balance: balance,
          }));
        });

        // Refresh network
        wallet.getNetwork().then((networkInfo: any) => {
          console.log('[useBTCWallet] Account change network:', networkInfo);
          setWalletState(prev => ({
            ...prev,
            network: networkInfo || 'livenet',
          }));
        }).catch(() => {
          console.log('Network detection not supported');
        });
      }
    };

    wallet.on('accountsChanged', handleAccountsChanged);

    return () => {
      if (wallet.removeListener) {
        wallet.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, [walletState.walletType, walletState.isConnected, getWalletInstance, disconnectWallet]);

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    sendBTC,
    signMessage,
    formatAddress,
    isWalletInstalled,
  };
}
