'use client';

import { useState, useEffect, useCallback } from 'react';

export interface WalletState {
  account: string | null;
  chainId: number | null;
  balance: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
}

export function useWallet() {
  const [walletState, setWalletState] = useState<WalletState>({
    account: null,
    chainId: null,
    balance: null,
    isConnected: false,
    isConnecting: false,
    error: null,
  });

  // Debug: Log wallet state changes
  useEffect(() => {
    console.log('[useWallet] State changed:', walletState);
  }, [walletState]);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = useCallback(() => {
    return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
  }, []);

  // Fetch balance for connected account
  const fetchBalance = useCallback(async (account: string) => {
    if (!window.ethereum || !account) return;

    try {
      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [account, 'latest'],
      }) as string;

      // Convert hex to decimal and format to ETH
      const balanceInWei = parseInt(balance, 16);
      const balanceInEth = (balanceInWei / 1e18).toFixed(4);

      setWalletState(prev => ({
        ...prev,
        balance: balanceInEth,
      }));
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  }, []);

  // Connect to MetaMask
  const connectWallet = useCallback(async () => {
    if (!isMetaMaskInstalled()) {
      setWalletState(prev => ({
        ...prev,
        error: 'Please install MetaMask to use this feature',
      }));
      window.open('https://metamask.io/download/', '_blank');
      return;
    }

    if (!window.ethereum) {
      setWalletState(prev => ({
        ...prev,
        error: 'MetaMask not found',
      }));
      return;
    }

    try {
      setWalletState(prev => ({ ...prev, isConnecting: true, error: null }));

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      }) as string[];

      // Get chain ID
      const chainId = await window.ethereum.request({
        method: 'eth_chainId',
      }) as string;

      setWalletState({
        account: accounts[0],
        chainId: parseInt(chainId, 16),
        balance: null,
        isConnected: true,
        isConnecting: false,
        error: null,
      });

      // Fetch balance after connecting
      fetchBalance(accounts[0]);
    } catch (error) {
      console.error('Error connecting to MetaMask:', error);
      setWalletState(prev => ({
        ...prev,
        isConnecting: false,
        error: error instanceof Error ? error.message : 'Failed to connect wallet',
      }));
    }
  }, [isMetaMaskInstalled]);

  // Disconnect wallet (clears local state only)
  const disconnectWallet = useCallback(() => {
    console.log('[useWallet] Disconnecting wallet (clearing local state)');
    
    // Clear local state
    setWalletState({
      account: null,
      chainId: null,
      balance: null,
      isConnected: false,
      isConnecting: false,
      error: null,
    });

    // Note: MetaMask doesn't provide a disconnect API
    // The connection persists in MetaMask until user manually disconnects
    // This is standard behavior for Web3 DApps
  }, []);

  // Format address for display (0x1234...5678)
  const formatAddress = useCallback((address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }, []);

  // Check if already connected on mount
  useEffect(() => {
    if (!isMetaMaskInstalled() || !window.ethereum) return;

    const checkConnection = async () => {
      try {
        console.log('[useWallet] Checking existing connection...');
        const accounts = await window.ethereum!.request({
          method: 'eth_accounts',
        }) as string[];

        console.log('[useWallet] Found accounts:', accounts);

        if (accounts.length > 0) {
          const chainId = await window.ethereum!.request({
            method: 'eth_chainId',
          }) as string;

          console.log('[useWallet] Setting connected state - account:', accounts[0], 'chainId:', chainId);

          setWalletState({
            account: accounts[0],
            chainId: parseInt(chainId, 16),
            balance: null,
            isConnected: true,
            isConnecting: false,
            error: null,
          });

          // Fetch balance after reconnecting
          fetchBalance(accounts[0]);
        } else {
          console.log('[useWallet] No accounts found, wallet not connected');
        }
      } catch (error) {
        console.error('[useWallet] Error checking wallet connection:', error);
      }
    };

    checkConnection();
  }, [isMetaMaskInstalled]);

  // Listen for account changes
  useEffect(() => {
    if (!isMetaMaskInstalled() || !window.ethereum) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        // User disconnected
        disconnectWallet();
      } else {
        setWalletState(prev => ({
          ...prev,
          account: accounts[0],
          isConnected: true,
        }));
        // Fetch balance for new account
        fetchBalance(accounts[0]);
      }
    };

    const handleChainChanged = (...args: unknown[]) => {
      const chainId = args[0] as string;
      setWalletState(prev => ({
        ...prev,
        chainId: parseInt(chainId, 16),
      }));
      // Reload the page on chain change (recommended by MetaMask)
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum!.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum!.removeListener('chainChanged', handleChainChanged);
    };
  }, [isMetaMaskInstalled, disconnectWallet, fetchBalance]);

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    formatAddress,
    isMetaMaskInstalled: isMetaMaskInstalled(),
  };
}
