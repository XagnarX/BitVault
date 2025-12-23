-- BitVault Database Schema
-- This file is for reference - GORM AutoMigrate will create tables automatically

-- Enable UUID extension (if needed)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    wallet_address VARCHAR(42) UNIQUE NOT NULL,
    nonce VARCHAR(64),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    email VARCHAR(255),
    kyc_status VARCHAR(20) DEFAULT 'none',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- vBTC balances table
CREATE TABLE IF NOT EXISTS vbtc_balances (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    balance DECIMAL(18, 8) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stakes table
CREATE TABLE IF NOT EXISTS stakes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    btc_amount DECIMAL(18, 8) NOT NULL,
    vbtc_amount DECIMAL(18, 8) NOT NULL,
    apr DECIMAL(5, 2),
    stake_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active',
    tx_hash VARCHAR(66),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Financing projects table
CREATE TABLE IF NOT EXISTS financing_projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    total_amount DECIMAL(18, 8) NOT NULL,
    raised_amount DECIMAL(18, 8) DEFAULT 0,
    apr DECIMAL(5, 2) NOT NULL,
    hashrate DECIMAL(18, 2),
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Financing investments table
CREATE TABLE IF NOT EXISTS financing_investments (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES financing_projects(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    btc_amount DECIMAL(18, 8) NOT NULL,
    rvbtc_amount DECIMAL(18, 8) NOT NULL,
    invest_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- rVBTC balances table
CREATE TABLE IF NOT EXISTS rvbtc_balances (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    project_id INTEGER REFERENCES financing_projects(id) ON DELETE CASCADE,
    balance DECIMAL(18, 8) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, project_id)
);

-- Withdrawals table
CREATE TABLE IF NOT EXISTS withdrawals (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    amount DECIMAL(18, 8) NOT NULL,
    wallet_address VARCHAR(42) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP,
    tx_hash VARCHAR(66),
    remark TEXT
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL,
    amount DECIMAL(18, 8) NOT NULL,
    currency VARCHAR(10),
    status VARCHAR(20),
    tx_hash VARCHAR(66),
    related_id INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Metrics table
CREATE TABLE IF NOT EXISTS metrics (
    id SERIAL PRIMARY KEY,
    tvl DECIMAL(18, 8) DEFAULT 0,
    apr DECIMAL(5, 2) DEFAULT 0,
    total_hashrate DECIMAL(18, 2) DEFAULT 0,
    rvbtc_supply DECIMAL(18, 8) DEFAULT 0,
    total_staked DECIMAL(18, 8) DEFAULT 0,
    active_users INTEGER DEFAULT 0,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- DeFi protocols table
CREATE TABLE IF NOT EXISTS defi_protocols (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(50),
    logo_url VARCHAR(255),
    active BOOLEAN DEFAULT TRUE,
    display_order INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_wallet ON users(wallet_address);
CREATE INDEX IF NOT EXISTS idx_stakes_user ON stakes(user_id);
CREATE INDEX IF NOT EXISTS idx_stakes_status ON stakes(status);
CREATE INDEX IF NOT EXISTS idx_investments_user ON financing_investments(user_id);
CREATE INDEX IF NOT EXISTS idx_investments_project ON financing_investments(project_id);
CREATE INDEX IF NOT EXISTS idx_withdrawals_user ON withdrawals(user_id);
CREATE INDEX IF NOT EXISTS idx_withdrawals_status ON withdrawals(status);
CREATE INDEX IF NOT EXISTS idx_transactions_user ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_metrics_timestamp ON metrics(timestamp);

-- Insert default DeFi protocols
INSERT INTO defi_protocols (name, color, display_order, active) VALUES
    ('Uniswap', 'from-pink-500 to-purple-500', 1, TRUE),
    ('SushiSwap', 'from-blue-400 to-cyan-400', 2, TRUE),
    ('Curve', 'from-yellow-400 to-orange-400', 3, TRUE),
    ('Balancer', 'from-gray-600 to-gray-800', 4, TRUE),
    ('Aave', 'from-purple-500 to-pink-500', 5, TRUE),
    ('1inch', 'from-red-500 to-orange-500', 6, TRUE),
    ('PancakeSwap', 'from-cyan-400 to-blue-500', 7, TRUE)
ON CONFLICT DO NOTHING;

-- Insert initial metrics
INSERT INTO metrics (tvl, apr, total_hashrate, rvbtc_supply, total_staked, active_users)
VALUES (1923721, 6.5, 55.12, 100000000, 0, 0)
ON CONFLICT DO NOTHING;
