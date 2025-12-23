package config

import (
	"encoding/json"
	"log"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/joho/godotenv"
)

type Config struct {
	Server   ServerConfig
	Database DatabaseConfig
	JWT      JWTConfig
	CORS     CORSConfig
	Mock     MockConfig
}

type ServerConfig struct {
	Port    string
	GinMode string
}

type DatabaseConfig struct {
	Host     string
	Port     string
	User     string
	Password string
	DBName   string
	SSLMode  string
}

type JWTConfig struct {
	Secret    string
	ExpiresIn time.Duration
}

type CORSConfig struct {
	AllowedOrigins []string
}

// MockUserBalance represents configured balance for a test user
type MockUserBalance struct {
	VBTCBalance    float64 // vBTC balance
	MaturedReturns float64 // Redeemable amount (到期可赎回额度)
	PendingReturns float64 // Locked amount (未到期锁仓金额)
}

// MockTransaction represents a mock transaction
type MockTransaction struct {
	Type        string  `json:"type"`
	Amount      float64 `json:"amount"`
	Currency    string  `json:"currency"`
	Direction   string  `json:"direction"`
	Description string  `json:"description"`
	CreatedAt   string  `json:"created_at"` // ISO 8601 format: "2025-10-06T10:00:00Z"
}

// MockTransactions holds transaction history for each wallet address
type MockTransactions map[string][]MockTransaction

type MockConfig struct {
	Enabled            bool
	DefaultAPR         float64
	InitialTVL         float64
	InitialStaked      float64
	TotalHashrate      float64
	RVBTCSupply        int64
	ActiveUsers        int64
	MaxTransactionCost float64
	MockBalances       map[string]*MockUserBalance // wallet_address -> balance info
	Transactions       MockTransactions            // wallet_address -> transaction history from JSON
}

var AppConfig *Config

// Load loads configuration from environment variables
func Load() error {
	// Load .env file if exists
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment variables")
	}

	expiresIn, _ := time.ParseDuration(getEnv("JWT_EXPIRES_IN", "24h"))

	// Load mock transactions from JSON file
	mockTransactions := loadMockTransactionsFromJSON(getEnv("MOCK_TRANSACTIONS_FILE", "mock_transactions.json"))

	AppConfig = &Config{
		Server: ServerConfig{
			Port:    getEnv("SERVER_PORT", "8080"),
			GinMode: getEnv("GIN_MODE", "debug"),
		},
		Database: DatabaseConfig{
			Host:     getEnv("DB_HOST", "localhost"),
			Port:     getEnv("DB_PORT", "5432"),
			User:     getEnv("DB_USER", "bitvault"),
			Password: getEnv("DB_PASSWORD", "bitvault_password"),
			DBName:   getEnv("DB_NAME", "bitvault_db"),
			SSLMode:  getEnv("DB_SSLMODE", "disable"),
		},
		JWT: JWTConfig{
			Secret:    getEnv("JWT_SECRET", "your-secret-key"),
			ExpiresIn: expiresIn,
		},
		CORS: CORSConfig{
			AllowedOrigins: parseCORSOrigins(getEnv("CORS_ALLOWED_ORIGINS", "http://localhost:3000")),
		},
		Mock: MockConfig{
			Enabled:            getEnv("MOCK_MODE", "true") == "true",
			DefaultAPR:         getEnvFloat("DEFAULT_APR", 6.5),
			InitialTVL:         getEnvFloat("INITIAL_TVL", 1923721),
			InitialStaked:      getEnvFloat("INITIAL_STAKED", 10000),
			TotalHashrate:      getEnvFloat("TOTAL_HASHRATE", 55.12),
			RVBTCSupply:        getEnvInt("RVBTC_SUPPLY", 100000000),
			ActiveUsers:        getEnvInt("ACTIVE_USERS", 5678),
			MaxTransactionCost: getEnvFloat("MAX_TRANSACTION_COST", 0.5),
			MockBalances:       parseMockBalances(getEnv("MOCK_BALANCES", "")),
			Transactions:       mockTransactions,
		},
	}

	return nil
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

func getEnvFloat(key string, defaultValue float64) float64 {
	if value := os.Getenv(key); value != "" {
		if parsed, err := strconv.ParseFloat(value, 64); err == nil {
			return parsed
		}
	}
	return defaultValue
}

func getEnvInt(key string, defaultValue int64) int64 {
	if value := os.Getenv(key); value != "" {
		if parsed, err := strconv.ParseInt(value, 10, 64); err == nil {
			return parsed
		}
	}
	return defaultValue
}

func parseCORSOrigins(origins string) []string {
	// Split by comma and trim spaces
	parts := strings.Split(origins, ",")
	result := make([]string, 0, len(parts))
	for _, part := range parts {
		trimmed := strings.TrimSpace(part)
		if trimmed != "" {
			result = append(result, trimmed)
		}
	}
	return result
}

// parseMockBalances parses MOCK_BALANCES config string to map
// Format: "address:vbtc:matured:pending,address2:vbtc2:matured2:pending2"
// Example: "bc1p...:888.8:99.9:66.6,tb1q...:666.6:50.5:30.3"
func parseMockBalances(balancesStr string) map[string]*MockUserBalance {
	result := make(map[string]*MockUserBalance)
	if balancesStr == "" {
		return result
	}

	// Split by comma to get each address:balance:matured:pending entry
	entries := strings.Split(balancesStr, ",")
	for _, entry := range entries {
		// Split by colon to separate fields
		parts := strings.Split(strings.TrimSpace(entry), ":")
		if len(parts) != 4 {
			log.Printf("⚠️  Warning: Invalid balance config format (expected address:vbtc:matured:pending): %s", entry)
			continue
		}

		address := strings.TrimSpace(parts[0])
		vbtcStr := strings.TrimSpace(parts[1])
		maturedStr := strings.TrimSpace(parts[2])
		pendingStr := strings.TrimSpace(parts[3])

		// Parse vBTC balance
		vbtc, err := strconv.ParseFloat(vbtcStr, 64)
		if err != nil {
			log.Printf("⚠️  Warning: Invalid vBTC balance for address %s: %s", address, vbtcStr)
			continue
		}

		// Parse matured returns
		matured, err := strconv.ParseFloat(maturedStr, 64)
		if err != nil {
			log.Printf("⚠️  Warning: Invalid matured returns for address %s: %s", address, maturedStr)
			continue
		}

		// Parse pending returns
		pending, err := strconv.ParseFloat(pendingStr, 64)
		if err != nil {
			log.Printf("⚠️  Warning: Invalid pending returns for address %s: %s", address, pendingStr)
			continue
		}

		result[address] = &MockUserBalance{
			VBTCBalance:    vbtc,
			MaturedReturns: matured,
			PendingReturns: pending,
		}

		log.Printf("✅ Loaded mock balance config: %s -> vBTC=%.8f, matured=%.8f, pending=%.8f",
			address, vbtc, matured, pending)
	}

	return result
}

// loadMockTransactionsFromJSON loads mock transaction history from JSON file
func loadMockTransactionsFromJSON(filePath string) MockTransactions {
	result := make(MockTransactions)

	// Read JSON file
	data, err := os.ReadFile(filePath)
	if err != nil {
		log.Printf("⚠️  Warning: Could not read mock transactions file %s: %v", filePath, err)
		log.Println("ℹ️  Will use default empty transaction history")
		return result
	}

	// Parse JSON
	if err := json.Unmarshal(data, &result); err != nil {
		log.Printf("⚠️  Warning: Could not parse mock transactions file %s: %v", filePath, err)
		log.Println("ℹ️  Will use default empty transaction history")
		return result
	}

	// Log loaded data
	log.Printf("✅ Loaded mock transactions from %s", filePath)
	for address, transactions := range result {
		log.Printf("   📍 %s: %d transactions", address, len(transactions))
	}

	return result
}
