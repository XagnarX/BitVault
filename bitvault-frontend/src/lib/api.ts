// API base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

// Fixed auth message (must match backend AUTH_MESSAGE)
export const AUTH_MESSAGE = "Welcome to BitVault!\n\nPlease sign this message to authenticate your wallet.\n\nThis request will not trigger any blockchain transaction or cost any gas fees.";

// API response types
export interface ApiResponse<T = any> {
  success?: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface AuthResponse {
  token: string;
  wallet_address: string;
}

export interface StakeRequest {
  btc_amount: string;
  tx_hash: string;
  wallet_address: string;
}

export interface StakeResponse {
  message: string;
  stake_id: number;
  status: string;
}

export interface Stake {
  id: number;
  user_id: number;
  btc_amount: string;
  vbtc_amount: string;
  tx_hash: string;
  wallet_address: string;
  status: string; // pending, confirmed, rejected
  confirmations: number;
  apr: string;
  created_at: string;
  updated_at: string;
}

// Auth API
export const authAPI = {
  // Login with wallet signature
  login: async (
    walletAddress: string,
    signature: string
  ): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        wallet_address: walletAddress,
        signature,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to login');
    }

    const data = await response.json();
    return data.data || data;
  },

  // Get fixed auth message (optional, can use AUTH_MESSAGE constant)
  getMessage: async (): Promise<string> => {
    const response = await fetch(`${API_BASE_URL}/auth/message`);

    if (!response.ok) {
      throw new Error('Failed to get auth message');
    }

    const data = await response.json();
    return data.data?.message || AUTH_MESSAGE;
  },
};

// Stake API
export const stakeAPI = {
  // Create stake request
  createStake: async (
    request: StakeRequest,
    token: string
  ): Promise<StakeResponse> => {
    const response = await fetch(`${API_BASE_URL}/stake`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create stake');
    }

    const data = await response.json();
    return data.data || data;
  },

  // Get stake history
  getHistory: async (token: string): Promise<{ stakes: Stake[]; total: number }> => {
    const response = await fetch(`${API_BASE_URL}/stake/history`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch stake history');
    }

    const data = await response.json();
    return data.data || data;
  },

  // Get stake detail
  getDetail: async (stakeId: number, token: string): Promise<Stake> => {
    const response = await fetch(`${API_BASE_URL}/stake/${stakeId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch stake detail');
    }

    const data = await response.json();
    return data.data || data;
  },
};

// Helper function to get token from localStorage
export const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('jwt_token');
};

// Helper function to save token and wallet address to localStorage
export const saveAuthToken = (token: string, walletAddress: string): void => {
  if (typeof window === 'undefined') return;
  console.log('[API] Saving auth data:', { token: token.substring(0, 20) + '...', walletAddress });
  localStorage.setItem('jwt_token', token);
  localStorage.setItem('wallet_address', walletAddress);

  // Dispatch custom event to notify other components
  console.log('[API] Dispatching walletConnected event');
  window.dispatchEvent(new CustomEvent('walletConnected', {
    detail: { token, walletAddress }
  }));
};

// Helper function to clear auth data
export const clearAuthData = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('jwt_token');
  localStorage.removeItem('wallet_address');
};
