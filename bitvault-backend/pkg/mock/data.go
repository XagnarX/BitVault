package mock

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"sync"
	"time"

	"bitvault-backend/config"
	"bitvault-backend/internal/models"

	"github.com/shopspring/decimal"
)

// MockDataStore holds all in-memory data for mock mode
type MockDataStore struct {
	mu                sync.RWMutex
	users             map[string]*models.User      // key: wallet_address
	usersByID         map[uint]*models.User        // key: user_id
	stakes            map[uint]*models.Stake       // key: stake_id
	userStakes        map[uint][]uint              // key: user_id, value: stake_ids
	vbtcBalances      map[uint]*models.VBTCBalance // key: user_id
	withdrawals       map[uint]*models.Withdrawal  // key: withdrawal_id
	userWithdrawals   map[uint][]uint              // key: user_id, value: withdrawal_ids
	transactions      map[uint]*models.Transaction // key: transaction_id
	userTransactions  map[uint][]uint              // key: user_id, value: transaction_ids
	financingProjects map[uint]*models.FinancingProject
	investments       map[uint]*models.FinancingInvestment
	userInvestments   map[uint][]uint               // key: user_id, value: investment_ids
	rvbtcBalances     map[uint]*models.RVBTCBalance // key: (userID*1000 + projectID)
	metrics           *models.Metrics
	defiProtocols     map[uint]*models.DeFiProtocol
	nextUserID        uint
	nextStakeID       uint
	nextWithdrawalID  uint
	nextTransactionID uint
	nextProjectID     uint
	nextInvestmentID  uint
}

var (
	store *MockDataStore
	once  sync.Once
)

// GetStore returns the singleton mock data store
func GetStore() *MockDataStore {
	once.Do(func() {
		store = &MockDataStore{
			users:             make(map[string]*models.User),
			usersByID:         make(map[uint]*models.User),
			stakes:            make(map[uint]*models.Stake),
			userStakes:        make(map[uint][]uint),
			vbtcBalances:      make(map[uint]*models.VBTCBalance),
			withdrawals:       make(map[uint]*models.Withdrawal),
			userWithdrawals:   make(map[uint][]uint),
			transactions:      make(map[uint]*models.Transaction),
			userTransactions:  make(map[uint][]uint),
			financingProjects: make(map[uint]*models.FinancingProject),
			investments:       make(map[uint]*models.FinancingInvestment),
			userInvestments:   make(map[uint][]uint),
			rvbtcBalances:     make(map[uint]*models.RVBTCBalance),
			defiProtocols:     make(map[uint]*models.DeFiProtocol),
			nextUserID:        1,
			nextStakeID:       1,
			nextWithdrawalID:  1,
			nextTransactionID: 1,
			nextProjectID:     1,
			nextInvestmentID:  1,
		}
		store.initializeDefaultData()
	})
	return store
}

// initializeDefaultData sets up default metrics and DeFi protocols
func (s *MockDataStore) initializeDefaultData() {
	// Read all metrics from config
	apr := config.AppConfig.Mock.DefaultAPR
	tvl := config.AppConfig.Mock.InitialTVL
	staked := config.AppConfig.Mock.InitialStaked
	hashrate := config.AppConfig.Mock.TotalHashrate
	rvbtcSupply := config.AppConfig.Mock.RVBTCSupply
	activeUsers := config.AppConfig.Mock.ActiveUsers
	maxTxCost := config.AppConfig.Mock.MaxTransactionCost

	s.metrics = &models.Metrics{
		ID:                 1,
		TVL:                decimal.NewFromFloat(tvl),
		APR:                decimal.NewFromFloat(apr),
		TotalHashrate:      decimal.NewFromFloat(hashrate),
		RVBTCSupply:        decimal.NewFromInt(rvbtcSupply),
		TotalStaked:        decimal.NewFromFloat(staked),
		ActiveUsers:        int(activeUsers),
		MaxTransactionCost: decimal.NewFromFloat(maxTxCost),
		Timestamp:          time.Now(),
	}

	defiData := []struct {
		name         string
		color        string
		displayOrder int
	}{
		{"Uniswap", "from-pink-500 to-purple-500", 1},
		{"SushiSwap", "from-blue-400 to-cyan-400", 2},
		{"Curve", "from-yellow-400 to-orange-400", 3},
		{"Balancer", "from-gray-600 to-gray-800", 4},
		{"Aave", "from-purple-500 to-pink-500", 5},
		{"1inch", "from-red-500 to-orange-500", 6},
		{"PancakeSwap", "from-cyan-400 to-blue-500", 7},
	}

	for _, d := range defiData {
		id := uint(len(s.defiProtocols) + 1)
		s.defiProtocols[id] = &models.DeFiProtocol{
			ID:           id,
			Name:         d.name,
			Color:        d.color,
			Active:       true,
			DisplayOrder: d.displayOrder,
			CreatedAt:    time.Now(),
			UpdatedAt:    time.Now(),
		}
	}

	// Initialize mock user balances from config (.env file)
	for walletAddress, balanceInfo := range config.AppConfig.Mock.MockBalances {
		// Create user directly (without lock since we're in initialization)
		user := &models.User{
			ID:            s.nextUserID,
			WalletAddress: walletAddress,
			CreatedAt:     time.Now(),
			UpdatedAt:     time.Now(),
		}
		s.users[walletAddress] = user
		s.usersByID[user.ID] = user

		// Set vBTC balance with matured and pending returns
		s.vbtcBalances[user.ID] = &models.VBTCBalance{
			ID:             user.ID,
			UserID:         user.ID,
			Balance:        decimal.NewFromFloat(balanceInfo.VBTCBalance),
			MaturedReturns: decimal.NewFromFloat(balanceInfo.MaturedReturns),
			PendingReturns: decimal.NewFromFloat(balanceInfo.PendingReturns),
			UpdatedAt:      time.Now(),
		}

		s.nextUserID++

		fmt.Printf("✅ Initialized mock user: %s (ID: %d)\n", walletAddress, user.ID)
		fmt.Printf("   - vBTC Balance: %.8f\n", balanceInfo.VBTCBalance)
		fmt.Printf("   - Matured Returns: %.8f BTC\n", balanceInfo.MaturedReturns)
		fmt.Printf("   - Pending Returns: %.8f BTC\n", balanceInfo.PendingReturns)

		// Initialize mock transaction history for each user from JSON config
		if transactions, exists := config.AppConfig.Mock.Transactions[walletAddress]; exists {
			s.initializeMockTransactionsFromJSON(user.ID, transactions)
		} else {
			fmt.Printf("   - No transaction history found in JSON for this user\n")
		}
	}
}

// initializeMockTransactionsFromJSON creates mock transaction history for a user from JSON config
func (s *MockDataStore) initializeMockTransactionsFromJSON(userID uint, transactions []config.MockTransaction) {
	for _, tx := range transactions {
		// Parse the created_at timestamp from JSON
		createdAt, err := time.Parse(time.RFC3339, tx.CreatedAt)
		if err != nil {
			// If parsing fails, use current time as fallback
			fmt.Printf("   ⚠️  Warning: Invalid timestamp format for transaction: %s, using current time\n", tx.CreatedAt)
			createdAt = time.Now()
		}

		transaction := &models.Transaction{
			ID:          s.nextTransactionID,
			UserID:      userID,
			Type:        tx.Type,
			Amount:      decimal.NewFromFloat(tx.Amount),
			Currency:    tx.Currency,
			Direction:   tx.Direction,
			Status:      "completed",
			Description: tx.Description,
			CreatedAt:   createdAt,
		}

		s.transactions[transaction.ID] = transaction
		s.userTransactions[userID] = append(s.userTransactions[userID], transaction.ID)
		s.nextTransactionID++
	}

	fmt.Printf("   - Initialized %d mock transactions\n", len(transactions))
}

// initializeMockTransactions creates mock transaction history for a user (deprecated, kept for compatibility)
func (s *MockDataStore) initializeMockTransactions(userID uint) {
	now := time.Now()

	mockTransactions := []struct {
		txType      string
		amount      float64
		currency    string
		direction   string // "in" or "out"
		description string
		daysAgo     int
	}{
		// Oldest transactions first
		{"stake", 100.0, "vBTC", "in", "质押 - BTC Staking Pro", 30},
		{"airdrop", 5.2, "vBTC", "in", "质押空投 - 每日收益", 25},
		{"airdrop", 5.3, "vBTC", "in", "质押空投 - 每日收益", 20},
		{"swap", 50.0, "vBTC", "out", "Swap交易 - vBTC to BTC", 18},
		{"swap", 50.5, "BTC", "in", "Swap交易 - vBTC to BTC", 18},
		{"airdrop", 5.1, "vBTC", "in", "质押空投 - 每日收益", 15},
		{"stake", 200.0, "vBTC", "in", "质押 - Long-term Staking", 10},
		{"airdrop", 10.5, "vBTC", "in", "质押空投 - 复利收益", 5},
		{"redeem", 150.0, "vBTC", "out", "到期赎回 - BTC Staking Pro", 2},
		{"airdrop", 8.3, "vBTC", "in", "质押空投 - 推荐奖励", 1},
	}

	for _, tx := range mockTransactions {
		transaction := &models.Transaction{
			ID:          s.nextTransactionID,
			UserID:      userID,
			Type:        tx.txType,
			Amount:      decimal.NewFromFloat(tx.amount),
			Currency:    tx.currency,
			Direction:   tx.direction,
			Status:      "completed",
			Description: tx.description,
			CreatedAt:   now.AddDate(0, 0, -tx.daysAgo),
		}

		s.transactions[transaction.ID] = transaction
		s.userTransactions[userID] = append(s.userTransactions[userID], transaction.ID)
		s.nextTransactionID++
	}

	fmt.Printf("   - Initialized %d mock transactions\n", len(mockTransactions))
}

// ===== User Operations =====

// GetOrCreateUser gets or creates a user
func (s *MockDataStore) GetOrCreateUser(walletAddress string) *models.User {
	s.mu.Lock()
	defer s.mu.Unlock()

	if user, exists := s.users[walletAddress]; exists {
		return user
	}

	user := &models.User{
		ID:            s.nextUserID,
		WalletAddress: walletAddress,
		CreatedAt:     time.Now(),
		UpdatedAt:     time.Now(),
	}

	s.users[walletAddress] = user
	s.usersByID[user.ID] = user
	s.vbtcBalances[user.ID] = &models.VBTCBalance{
		ID:             uint(len(s.vbtcBalances) + 1),
		UserID:         user.ID,
		Balance:        decimal.NewFromInt(0),
		MaturedReturns: decimal.NewFromInt(0),
		PendingReturns: decimal.NewFromInt(0),
		UpdatedAt:      time.Now(),
	}
	s.nextUserID++

	return user
}

// GetUserByWallet gets user by wallet address
func (s *MockDataStore) GetUserByWallet(walletAddress string) *models.User {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.users[walletAddress]
}

// GetUserByID gets user by ID
func (s *MockDataStore) GetUserByID(id uint) *models.User {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.usersByID[id]
}

// UpdateUserNonce updates user's nonce
func (s *MockDataStore) UpdateUserNonce(userID uint, nonce string) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if user, exists := s.usersByID[userID]; exists {
		user.Nonce = nonce
		user.UpdatedAt = time.Now()
	}
}

// ===== Stake Operations =====

// CreateStake creates a new stake record
func (s *MockDataStore) CreateStake(walletAddress string, btcAmount, vbtcAmount, apr decimal.Decimal, txHash string) *models.Stake {
	s.mu.Lock()
	defer s.mu.Unlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return nil
	}

	stake := &models.Stake{
		ID:            s.nextStakeID,
		UserID:        user.ID,
		WalletAddress: walletAddress,
		BTCAmount:     btcAmount,
		VBTCAmount:    vbtcAmount,
		APR:           apr,
		StakeTime:     time.Now(),
		Status:        "active",
		TxHash:        txHash,
		CreatedAt:     time.Now(),
		UpdatedAt:     time.Now(),
	}

	s.stakes[stake.ID] = stake
	s.userStakes[user.ID] = append(s.userStakes[user.ID], stake.ID)

	// Update VBTC balance
	if balance, exists := s.vbtcBalances[user.ID]; exists {
		balance.Balance = balance.Balance.Add(vbtcAmount)
		balance.UpdatedAt = time.Now()
	}

	// Update metrics
	s.metrics.TotalStaked = s.metrics.TotalStaked.Add(btcAmount)
	s.metrics.TVL = s.metrics.TVL.Add(btcAmount)
	s.metrics.ActiveUsers = len(s.usersByID)

	s.nextStakeID++

	return stake
}

// GetStakeByID gets stake by ID
func (s *MockDataStore) GetStakeByID(id uint) *models.Stake {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.stakes[id]
}

// GetUserStakes gets all stakes for a user
func (s *MockDataStore) GetUserStakes(walletAddress string) []*models.Stake {
	s.mu.RLock()
	defer s.mu.RUnlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return []*models.Stake{}
	}

	stakeIDs := s.userStakes[user.ID]
	stakes := make([]*models.Stake, 0, len(stakeIDs))
	for _, id := range stakeIDs {
		if stake, exists := s.stakes[id]; exists {
			stakes = append(stakes, stake)
		}
	}
	return stakes
}

// ===== VBTC Balance Operations =====

// GetVBTCBalance gets vBTC balance for a user
func (s *MockDataStore) GetVBTCBalance(walletAddress string) *models.VBTCBalance {
	s.mu.RLock()
	defer s.mu.RUnlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return nil
	}

	return s.vbtcBalances[user.ID]
}

// UpdateVBTCBalance updates vBTC balance
func (s *MockDataStore) UpdateVBTCBalance(walletAddress string, amount decimal.Decimal) {
	s.mu.Lock()
	defer s.mu.Unlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return
	}

	if balance, exists := s.vbtcBalances[user.ID]; exists {
		balance.Balance = amount
		balance.UpdatedAt = time.Now()
	}
}

// ===== Withdrawal Operations =====

// CreateWithdrawal creates a new withdrawal request
func (s *MockDataStore) CreateWithdrawal(userWalletAddress string, amount decimal.Decimal, withdrawalAddress string) *models.Withdrawal {
	s.mu.Lock()
	defer s.mu.Unlock()

	// Get user by wallet address
	user, exists := s.users[userWalletAddress]
	if !exists {
		return nil
	}

	withdrawal := &models.Withdrawal{
		ID:                s.nextWithdrawalID,
		UserID:            user.ID,
		UserWalletAddress: userWalletAddress,
		Amount:            amount,
		WalletAddress:     withdrawalAddress,
		Status:            "pending",
		CreatedAt:         time.Now(),
	}

	s.withdrawals[withdrawal.ID] = withdrawal
	s.userWithdrawals[user.ID] = append(s.userWithdrawals[user.ID], withdrawal.ID)
	s.nextWithdrawalID++

	return withdrawal
}

// GetUserWithdrawals gets all withdrawals for a user
func (s *MockDataStore) GetUserWithdrawals(walletAddress string) []*models.Withdrawal {
	s.mu.RLock()
	defer s.mu.RUnlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return []*models.Withdrawal{}
	}

	withdrawalIDs := s.userWithdrawals[user.ID]
	withdrawals := make([]*models.Withdrawal, 0, len(withdrawalIDs))
	for _, id := range withdrawalIDs {
		if w, exists := s.withdrawals[id]; exists {
			withdrawals = append(withdrawals, w)
		}
	}
	return withdrawals
}

// ProcessWithdrawal processes a withdrawal and updates balances and metrics
func (s *MockDataStore) ProcessWithdrawal(walletAddress string, amount decimal.Decimal) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return fmt.Errorf("user not found")
	}

	// Check balance
	balance, exists := s.vbtcBalances[user.ID]
	if !exists || balance.Balance.LessThan(amount) {
		return fmt.Errorf("insufficient balance")
	}

	// Update vBTC balance (decrease)
	balance.Balance = balance.Balance.Sub(amount)
	balance.UpdatedAt = time.Now()

	// Update metrics (decrease TVL and TotalStaked)
	s.metrics.TVL = s.metrics.TVL.Sub(amount)
	s.metrics.TotalStaked = s.metrics.TotalStaked.Sub(amount)
	s.metrics.Timestamp = time.Now()

	return nil
}

// ===== Transaction Operations =====

// CreateTransaction creates a new transaction record
func (s *MockDataStore) CreateTransaction(walletAddress string, txType, amount, currency, status, txHash string) *models.Transaction {
	s.mu.Lock()
	defer s.mu.Unlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return nil
	}

	amountDecimal, _ := decimal.NewFromString(amount)

	transaction := &models.Transaction{
		ID:            s.nextTransactionID,
		UserID:        user.ID,
		WalletAddress: walletAddress,
		Type:          txType,
		Amount:        amountDecimal,
		Currency:      currency,
		Status:        status,
		TxHash:        txHash,
		CreatedAt:     time.Now(),
	}

	s.transactions[transaction.ID] = transaction
	s.userTransactions[user.ID] = append(s.userTransactions[user.ID], transaction.ID)
	s.nextTransactionID++

	return transaction
}

// GetUserTransactions gets all transactions for a user
func (s *MockDataStore) GetUserTransactions(walletAddress string) []*models.Transaction {
	s.mu.RLock()
	defer s.mu.RUnlock()

	// Get user by wallet address
	user, exists := s.users[walletAddress]
	if !exists {
		return []*models.Transaction{}
	}

	txIDs := s.userTransactions[user.ID]
	transactions := make([]*models.Transaction, 0, len(txIDs))
	for _, id := range txIDs {
		if tx, exists := s.transactions[id]; exists {
			transactions = append(transactions, tx)
		}
	}
	return transactions
}

// ===== Metrics Operations =====

// GetMetrics returns current metrics
func (s *MockDataStore) GetMetrics() *models.Metrics {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.metrics
}

// UpdateMetricsAPR updates APR value
func (s *MockDataStore) UpdateMetricsAPR(apr decimal.Decimal) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.metrics.APR = apr
	s.metrics.Timestamp = time.Now()
}

// ===== DeFi Protocol Operations =====

// GetAllDeFiProtocols returns all DeFi protocols
func (s *MockDataStore) GetAllDeFiProtocols() []*models.DeFiProtocol {
	s.mu.RLock()
	defer s.mu.RUnlock()

	protocols := make([]*models.DeFiProtocol, 0, len(s.defiProtocols))
	for _, p := range s.defiProtocols {
		protocols = append(protocols, p)
	}
	return protocols
}

// ===== Financing Operations =====

// CreateFinancingProject creates a new financing project
func (s *MockDataStore) CreateFinancingProject(name, description string, totalAmount, apr, hashrate decimal.Decimal) *models.FinancingProject {
	s.mu.Lock()
	defer s.mu.Unlock()

	project := &models.FinancingProject{
		ID:           s.nextProjectID,
		Name:         name,
		Description:  description,
		TotalAmount:  totalAmount,
		RaisedAmount: decimal.NewFromInt(0),
		APR:          apr,
		Hashrate:     hashrate,
		Status:       "active",
		CreatedAt:    time.Now(),
		UpdatedAt:    time.Now(),
	}

	s.financingProjects[project.ID] = project
	s.nextProjectID++

	return project
}

// GetFinancingProjects gets all financing projects
func (s *MockDataStore) GetFinancingProjects() []*models.FinancingProject {
	s.mu.RLock()
	defer s.mu.RUnlock()

	projects := make([]*models.FinancingProject, 0, len(s.financingProjects))
	for _, p := range s.financingProjects {
		projects = append(projects, p)
	}
	return projects
}

// GetFinancingProjectByID gets a project by ID
func (s *MockDataStore) GetFinancingProjectByID(id uint) *models.FinancingProject {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.financingProjects[id]
}

// ===== Utility Functions =====

// GenerateRandomNonce generates a random nonce
func GenerateRandomNonce() string {
	b := make([]byte, 32)
	rand.Read(b)
	return hex.EncodeToString(b)
}

// ===== RWA Finance Functions =====

// GetRWAPoolStats returns RWA financing pool statistics
func (s *MockDataStore) GetRWAPoolStats() *models.RWAPoolStats {
	s.mu.RLock()
	defer s.mu.RUnlock()

	return &models.RWAPoolStats{
		TotalFinancing:     "212",
		TotalFinancers:     360,
		CurrentRaised:      "343.769",
		ProgressPercentage: 68,
		Participants:       15831,
		DiscountRate:       "0.7:1",
	}
}

// CreateRWAApplication creates a new RWA financing application
func (s *MockDataStore) CreateRWAApplication(
	email, telegram, emailAlt string,
	targetAmount decimal.Decimal,
	minerDetails string,
) *models.RWAApplication {
	s.mu.Lock()
	defer s.mu.Unlock()

	app := &models.RWAApplication{
		ID:           GenerateRandomNonce()[:16],
		Email:        email,
		Telegram:     telegram,
		EmailAlt:     emailAlt,
		TargetAmount: targetAmount,
		MinerDetails: minerDetails,
		Status:       "pending",
		CreatedAt:    time.Now(),
		UpdatedAt:    time.Now(),
	}

	return app
}
