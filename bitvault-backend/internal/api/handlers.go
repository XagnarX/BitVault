package api

import (
	"fmt"
	"log"
	"time"

	"bitvault-backend/internal/middleware"
	"bitvault-backend/pkg/mock"
	"bitvault-backend/pkg/utils"
	"github.com/gin-gonic/gin"
	"github.com/shopspring/decimal"
)

// AuthHandler handles authentication endpoints
type AuthHandler struct {
	store *mock.MockDataStore
}

// NewAuthHandler creates a new auth handler
func NewAuthHandler() *AuthHandler {
	return &AuthHandler{
		store: mock.GetStore(),
	}
}

// Fixed message for wallet signature
const AUTH_MESSAGE = "Welcome to BitVault!\n\nPlease sign this message to authenticate your wallet.\n\nThis request will not trigger any blockchain transaction or cost any gas fees."

// Login verifies wallet signature and issues JWT token
// POST /api/v1/auth/login
func (h *AuthHandler) Login(c *gin.Context) {
	var req struct {
		WalletAddress string `json:"wallet_address" binding:"required"`
		Signature     string `json:"signature" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.BadRequestResponse(c, "wallet_address and signature are required")
		return
	}

	// Get or create user (for ensuring user exists in system)
	h.store.GetOrCreateUser(req.WalletAddress)

	// In mock mode, we accept any non-empty signature
	// In production, you would verify the signature against AUTH_MESSAGE using the wallet's public key
	if req.Signature == "" {
		utils.UnauthorizedResponse(c, "Invalid signature")
		return
	}

	log.Printf("✅ Wallet authenticated: %s", req.WalletAddress)

	// Generate JWT token (only with wallet address)
	token, err := utils.GenerateToken(req.WalletAddress)
	if err != nil {
		utils.InternalServerErrorResponse(c, "Failed to generate token")
		return
	}

	utils.SuccessResponse(c, gin.H{
		"token":          token,
		"wallet_address": req.WalletAddress,
	})
}

// GetMessage returns the fixed message for wallet signing
// GET /api/v1/auth/message
func (h *AuthHandler) GetMessage(c *gin.Context) {
	utils.SuccessResponse(c, gin.H{
		"message": AUTH_MESSAGE,
	})
}

// StakeHandler handles staking endpoints
type StakeHandler struct {
	store *mock.MockDataStore
}

// NewStakeHandler creates a new stake handler
func NewStakeHandler() *StakeHandler {
	return &StakeHandler{
		store: mock.GetStore(),
	}
}

// CreateStake creates a new stake
// POST /api/v1/stake
func (h *StakeHandler) CreateStake(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	var req struct {
		BTCAmount     string `json:"btc_amount" binding:"required"`
		TxHash        string `json:"tx_hash" binding:"required"`
		WalletAddress string `json:"wallet_address" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.BadRequestResponse(c, "btc_amount, tx_hash, and wallet_address are required")
		return
	}

	// Parse BTC amount
	btcAmount, err := decimal.NewFromString(req.BTCAmount)
	if err != nil || btcAmount.LessThanOrEqual(decimal.Zero) {
		utils.BadRequestResponse(c, "Invalid btc_amount")
		return
	}

	// Calculate vBTC amount (1:1 ratio for now)
	vbtcAmount := btcAmount

	// Get current APR from metrics
	metrics := h.store.GetMetrics()
	apr := metrics.APR

	// Create stake
	stake := h.store.CreateStake(walletAddress, btcAmount, vbtcAmount, apr, req.TxHash)

	// Create transaction record
	h.store.CreateTransaction(
		walletAddress,
		"stake",
		btcAmount.String(),
		"BTC",
		"pending",
		req.TxHash,
	)

	utils.SuccessWithMessage(c, "Stake created successfully", gin.H{
		"stake_id":   stake.ID,
		"status":     stake.Status,
		"vbtc_amount": stake.VBTCAmount.String(),
	})

	log.Printf("Created stake for wallet %s: %s BTC", walletAddress, btcAmount.String())
}

// GetBalance retrieves user's vBTC balance
// GET /api/v1/stake/balance
func (h *StakeHandler) GetBalance(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	balance := h.store.GetVBTCBalance(walletAddress)
	if balance == nil {
		utils.NotFoundResponse(c, "Balance not found")
		return
	}

	utils.SuccessResponse(c, gin.H{
		"balance":         balance.Balance.String(),
		"matured_returns": balance.MaturedReturns.String(),
		"pending_returns": balance.PendingReturns.String(),
		"updated_at":      balance.UpdatedAt,
	})
}

// GetHistory retrieves user's stake history
// GET /api/v1/stake/history
func (h *StakeHandler) GetHistory(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	stakes := h.store.GetUserStakes(walletAddress)

	type StakeResponse struct {
		ID         uint   `json:"id"`
		BTCAmount  string `json:"btc_amount"`
		VBTCAmount string `json:"vbtc_amount"`
		APR        string `json:"apr"`
		StakeTime  string `json:"stake_time"`
		Status     string `json:"status"`
		TxHash     string `json:"tx_hash"`
	}

	var stakeResponses []StakeResponse
	for _, stake := range stakes {
		stakeResponses = append(stakeResponses, StakeResponse{
			ID:         stake.ID,
			BTCAmount:  stake.BTCAmount.String(),
			VBTCAmount: stake.VBTCAmount.String(),
			APR:        stake.APR.String(),
			StakeTime:  stake.StakeTime.Format("2006-01-02 15:04:05"),
			Status:     stake.Status,
			TxHash:     stake.TxHash,
		})
	}

	utils.SuccessResponse(c, gin.H{
		"stakes": stakeResponses,
		"total":  len(stakeResponses),
	})
}

// GetDetail retrieves a specific stake's details
// GET /api/v1/stake/:id
func (h *StakeHandler) GetDetail(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	stakeID := c.Param("id")
	// Parse stakeID (simple parsing for now)
	var id uint
	fmt.Sscanf(stakeID, "%d", &id)

	stake := h.store.GetStakeByID(id)
	if stake == nil {
		utils.NotFoundResponse(c, "Stake not found")
		return
	}

	// Verify ownership
	if stake.WalletAddress != walletAddress {
		utils.UnauthorizedResponse(c, "You don't have permission to view this stake")
		return
	}

	utils.SuccessResponse(c, gin.H{
		"id":          stake.ID,
		"btc_amount":  stake.BTCAmount.String(),
		"vbtc_amount": stake.VBTCAmount.String(),
		"apr":         stake.APR.String(),
		"stake_time":  stake.StakeTime.Format("2006-01-02 15:04:05"),
		"status":      stake.Status,
		"tx_hash":     stake.TxHash,
	})
}

// GetOrders retrieves user's stake orders with earnings grouped by stake
// GET /api/v1/stake/orders
func (h *StakeHandler) GetOrders(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	// Get all transactions for the user
	transactions := h.store.GetUserTransactions(walletAddress)

	// Get current balance
	balance := h.store.GetVBTCBalance(walletAddress)
	var totalBalance string
	if balance != nil {
		totalBalance = balance.Balance.String()
	} else {
		totalBalance = "0"
	}

	type AirdropDetail struct {
		Amount string `json:"amount"`
		Date   string `json:"date"`
	}

	type StakeOrder struct {
		StakeID          string          `json:"stake_id"`
		Period           string          `json:"period"`
		StakeAmount      string          `json:"stake_amount"`
		StakeTime        string          `json:"stake_time"`
		MaturityTime     string          `json:"maturity_time"`
		Status           string          `json:"status"` // "staking" or "matured"
		CurrentEarnings  string          `json:"current_earnings"`
		Airdrops         []AirdropDetail `json:"airdrops"`
	}

	// Build stake orders by grouping transactions
	var orders []StakeOrder
	stakeMap := make(map[int]*StakeOrder) // Use index as key to maintain order
	stakeIndex := 0

	for _, tx := range transactions {
		if tx.Type == "stake" {
			// Create new stake order
			stakeTime, _ := time.Parse("2006-01-02 15:04:05", tx.CreatedAt.Format("2006-01-02 15:04:05"))

			// Calculate maturity time (assume 1 year period)
			maturityTime := stakeTime.AddDate(1, 0, 0)

			// Determine status
			status := "staking"
			if time.Now().After(maturityTime) {
				status = "matured"
			}

			// Format stake_id from date
			stakeID := fmt.Sprintf("#%s", stakeTime.Format("20060102"))

			order := &StakeOrder{
				StakeID:         stakeID,
				Period:          "1年期",
				StakeAmount:     tx.Amount.String(),
				StakeTime:       stakeTime.Format("2006.1.2"),
				MaturityTime:    maturityTime.Format("2006.1.2"),
				Status:          status,
				CurrentEarnings: "0",
				Airdrops:        []AirdropDetail{},
			}

			stakeMap[stakeIndex] = order
			stakeIndex++
		}
	}

	// Now group airdrops with stakes
	// Strategy: Assign each airdrop to the most recent stake before it
	for _, tx := range transactions {
		if tx.Type == "airdrop" {
			txTime := tx.CreatedAt

			// Find the most recent stake before this airdrop
			var targetStake *StakeOrder
			var latestStakeTime time.Time

			for _, order := range stakeMap {
				stakeTime, _ := time.Parse("2006.1.2", order.StakeTime)
				// Check if this stake is before the airdrop
				if stakeTime.Before(txTime) || stakeTime.Equal(txTime) {
					// Check if this is the most recent stake so far
					if targetStake == nil || stakeTime.After(latestStakeTime) {
						targetStake = order
						latestStakeTime = stakeTime
					}
				}
			}

			if targetStake != nil {
				// Add airdrop to this stake
				targetStake.Airdrops = append(targetStake.Airdrops, AirdropDetail{
					Amount: tx.Amount.String(),
					Date:   tx.CreatedAt.Format("2006-01-02 15:04:05"),
				})

				// Update current earnings
				currentEarnings, _ := decimal.NewFromString(targetStake.CurrentEarnings)
				currentEarnings = currentEarnings.Add(tx.Amount)
				targetStake.CurrentEarnings = currentEarnings.String()
			}
		}
	}

	// Convert map to slice (maintain insertion order)
	for i := 0; i < stakeIndex; i++ {
		if order, exists := stakeMap[i]; exists {
			orders = append(orders, *order)
		}
	}

	utils.SuccessResponse(c, gin.H{
		"stakes":        orders,
		"total":         len(orders),
		"total_balance": totalBalance,
	})

	log.Printf("Retrieved %d stake orders for wallet %s", len(orders), walletAddress)
}

// MetricsHandler handles metrics endpoints
type MetricsHandler struct {
	store *mock.MockDataStore
}

// NewMetricsHandler creates a new metrics handler
func NewMetricsHandler() *MetricsHandler {
	return &MetricsHandler{
		store: mock.GetStore(),
	}
}

// GetRealtime retrieves real-time protocol metrics
// GET /api/v1/metrics/realtime
func (h *MetricsHandler) GetRealtime(c *gin.Context) {
	metrics := h.store.GetMetrics()

	utils.SuccessResponse(c, gin.H{
		"apr":                  metrics.APR.String(),
		"tvl":                  metrics.TVL.String(),
		"total_staked":         metrics.TotalStaked.String(),
		"total_hashrate":       metrics.TotalHashrate.String(),
		"rvbtc_supply":         metrics.RVBTCSupply.String(),
		"active_users":         metrics.ActiveUsers,
		"max_transaction_cost": metrics.MaxTransactionCost.String(),
		"timestamp":            metrics.Timestamp.Format("2006-01-02 15:04:05"),
	})

	log.Printf("Retrieved realtime metrics")
}

// DeFiHandler handles DeFi protocol endpoints
type DeFiHandler struct {
	store *mock.MockDataStore
}

// NewDeFiHandler creates a new DeFi handler
func NewDeFiHandler() *DeFiHandler {
	return &DeFiHandler{
		store: mock.GetStore(),
	}
}

// GetProtocols retrieves all DeFi protocols
// GET /api/v1/defi/protocols
func (h *DeFiHandler) GetProtocols(c *gin.Context) {
	protocols := h.store.GetAllDeFiProtocols()

	type ProtocolResponse struct {
		ID           uint   `json:"id"`
		Name         string `json:"name"`
		Color        string `json:"color"`
		Active       bool   `json:"active"`
		DisplayOrder int    `json:"display_order"`
	}

	var responses []ProtocolResponse
	for _, p := range protocols {
		responses = append(responses, ProtocolResponse{
			ID:           p.ID,
			Name:         p.Name,
			Color:        p.Color,
			Active:       p.Active,
			DisplayOrder: p.DisplayOrder,
		})
	}

	utils.SuccessResponse(c, gin.H{
		"protocols": responses,
		"total":     len(responses),
	})

	log.Printf("Retrieved %d DeFi protocols", len(responses))
}

// WithdrawalHandler handles withdrawal endpoints
type WithdrawalHandler struct {
	store *mock.MockDataStore
}

// NewWithdrawalHandler creates a new withdrawal handler
func NewWithdrawalHandler() *WithdrawalHandler {
	return &WithdrawalHandler{
		store: mock.GetStore(),
	}
}

// CreateWithdrawal creates a new withdrawal request
// POST /api/v1/withdrawal
func (h *WithdrawalHandler) CreateWithdrawal(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	var req struct {
		Amount        string `json:"amount" binding:"required"`
		WalletAddress string `json:"wallet_address" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.BadRequestResponse(c, "amount and wallet_address are required")
		return
	}

	// Parse amount
	amount, err := decimal.NewFromString(req.Amount)
	if err != nil || amount.LessThanOrEqual(decimal.Zero) {
		utils.BadRequestResponse(c, "Invalid amount")
		return
	}

	// Check if user has sufficient balance
	balance := h.store.GetVBTCBalance(walletAddress)
	if balance == nil || balance.Balance.LessThan(amount) {
		utils.BadRequestResponse(c, "Insufficient balance")
		return
	}

	// Process withdrawal (update balance and metrics)
	if err := h.store.ProcessWithdrawal(walletAddress, amount); err != nil {
		utils.BadRequestResponse(c, err.Error())
		return
	}

	// Create withdrawal record
	withdrawal := h.store.CreateWithdrawal(walletAddress, amount, req.WalletAddress)

	// Create transaction record
	h.store.CreateTransaction(
		walletAddress,
		"withdraw",
		amount.String(),
		"vBTC",
		"completed",
		withdrawal.TxHash,
	)

	utils.SuccessWithMessage(c, "Withdrawal processed successfully", gin.H{
		"withdrawal_id": withdrawal.ID,
		"amount":        withdrawal.Amount.String(),
		"status":        withdrawal.Status,
	})

	log.Printf("Processed withdrawal for wallet %s: %s vBTC", walletAddress, amount.String())
}

// GetHistory retrieves user's withdrawal history
// GET /api/v1/withdrawal/history
func (h *WithdrawalHandler) GetHistory(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	withdrawals := h.store.GetUserWithdrawals(walletAddress)

	type WithdrawalResponse struct {
		ID            uint   `json:"id"`
		Amount        string `json:"amount"`
		WalletAddress string `json:"wallet_address"`
		Status        string `json:"status"`
		CreatedAt     string `json:"created_at"`
		TxHash        string `json:"tx_hash,omitempty"`
	}

	var responses []WithdrawalResponse
	for _, w := range withdrawals {
		responses = append(responses, WithdrawalResponse{
			ID:            w.ID,
			Amount:        w.Amount.String(),
			WalletAddress: w.WalletAddress,
			Status:        w.Status,
			CreatedAt:     w.CreatedAt.Format("2006-01-02 15:04:05"),
			TxHash:        w.TxHash,
		})
	}

	utils.SuccessResponse(c, gin.H{
		"withdrawals": responses,
		"total":       len(responses),
	})
}

// TransactionHandler handles transaction history endpoints
type TransactionHandler struct {
	store *mock.MockDataStore
}

// NewTransactionHandler creates a new transaction handler
func NewTransactionHandler() *TransactionHandler {
	return &TransactionHandler{
		store: mock.GetStore(),
	}
}

// GetHistory retrieves user's transaction history with total balance
// GET /api/v1/transactions/history
func (h *TransactionHandler) GetHistory(c *gin.Context) {
	walletAddress := middleware.GetWalletAddress(c)
	if walletAddress == "" {
		utils.UnauthorizedResponse(c, "User not authenticated")
		return
	}

	// Get all transactions for the user
	transactions := h.store.GetUserTransactions(walletAddress)

	// Get current balance
	balance := h.store.GetVBTCBalance(walletAddress)
	var totalBalance string
	if balance != nil {
		totalBalance = balance.Balance.String()
	} else {
		totalBalance = "0"
	}

	// Format transaction response
	type TransactionResponse struct {
		ID          uint   `json:"id"`
		Type        string `json:"type"`        // stake, airdrop, swap, redeem, withdraw
		Amount      string `json:"amount"`
		Currency    string `json:"currency"`    // BTC, vBTC, rVBTC
		Direction   string `json:"direction"`   // in (+), out (-)
		Description string `json:"description"`
		Status      string `json:"status"`
		TxHash      string `json:"tx_hash,omitempty"`
		CreatedAt   string `json:"created_at"`
	}

	var txResponses []TransactionResponse
	for _, tx := range transactions {
		txResponses = append(txResponses, TransactionResponse{
			ID:          tx.ID,
			Type:        tx.Type,
			Amount:      tx.Amount.String(),
			Currency:    tx.Currency,
			Direction:   tx.Direction,
			Description: tx.Description,
			Status:      tx.Status,
			TxHash:      tx.TxHash,
			CreatedAt:   tx.CreatedAt.Format("2006-01-02 15:04:05"),
		})
	}

	utils.SuccessResponse(c, gin.H{
		"transactions":  txResponses,
		"total":         len(txResponses),
		"total_balance": totalBalance, // Current vBTC balance
	})

	log.Printf("Retrieved %d transactions for wallet %s", len(txResponses), walletAddress)
}

// RWAFinanceHandler handles RWA financing endpoints
type RWAFinanceHandler struct {
	store *mock.MockDataStore
}

// NewRWAFinanceHandler creates a new RWA finance handler
func NewRWAFinanceHandler() *RWAFinanceHandler {
	return &RWAFinanceHandler{
		store: mock.GetStore(),
	}
}

// GetPoolStats retrieves RWA financing pool statistics
// GET /api/v1/rwa/pool-stats
func (h *RWAFinanceHandler) GetPoolStats(c *gin.Context) {
	stats := h.store.GetRWAPoolStats()
	
	utils.SuccessResponse(c, gin.H{
		"total_financing":     stats.TotalFinancing,
		"total_financers":     stats.TotalFinancers,
		"current_raised":      stats.CurrentRaised,
		"progress_percentage": stats.ProgressPercentage,
		"participants":        stats.Participants,
		"discount_rate":       stats.DiscountRate,
	})
}

// SubmitApplication submits an RWA financing application
// POST /api/v1/rwa/applications
func (h *RWAFinanceHandler) SubmitApplication(c *gin.Context) {
	var req struct {
		Email         string `json:"email" binding:"required"`
		Telegram      string `json:"telegram" binding:"required"`
		EmailAlt      string `json:"email_alt"`
		TargetAmount  string `json:"target_amount" binding:"required"`
		MinerDetails  string `json:"miner_details" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.BadRequestResponse(c, "Missing required fields")
		return
	}

	// Validate target amount
	targetAmount, err := decimal.NewFromString(req.TargetAmount)
	if err != nil || targetAmount.LessThan(decimal.NewFromInt(1)) {
		utils.BadRequestResponse(c, "Target amount must be at least 1 BTC")
		return
	}

	// Store application
	app := h.store.CreateRWAApplication(
		req.Email,
		req.Telegram,
		req.EmailAlt,
		targetAmount,
		req.MinerDetails,
	)

	utils.SuccessResponse(c, gin.H{
		"application_id": app.ID,
		"status":         app.Status,
		"created_at":     app.CreatedAt.Format("2006-01-02 15:04:05"),
		"message":        "Application submitted successfully. Our team will contact you soon.",
	})

	log.Printf("RWA application submitted: ID=%s, Amount=%s BTC, Email=%s", 
		app.ID, req.TargetAmount, req.Email)
}
