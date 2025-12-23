package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// User represents a user with wallet address
type User struct {
	ID            uint      `gorm:"primaryKey" json:"id"`
	WalletAddress string    `gorm:"unique;not null;size:42" json:"wallet_address"`
	Nonce         string    `gorm:"size:64" json:"-"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

// UserProfile represents optional user profile information
type UserProfile struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	UserID    uint      `gorm:"not null" json:"user_id"`
	Email     string    `gorm:"size:255" json:"email"`
	KYCStatus string    `gorm:"size:20;default:'none'" json:"kyc_status"`
	CreatedAt time.Time `json:"created_at"`

	// Relations
	User User `gorm:"foreignKey:UserID" json:"-"`
}

// VBTCBalance represents vBTC balance for a user
type VBTCBalance struct {
	ID             uint            `gorm:"primaryKey" json:"id"`
	UserID         uint            `gorm:"unique;not null" json:"user_id"`
	Balance        decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"balance"`
	MaturedReturns decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"matured_returns"`  // Redeemable amount
	PendingReturns decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"pending_returns"`  // Locked amount
	UpdatedAt      time.Time       `json:"updated_at"`

	// Relations
	User User `gorm:"foreignKey:UserID" json:"-"`
}

// RVBTCBalance represents rVBTC balance for a user in a specific project
type RVBTCBalance struct {
	ID        uint            `gorm:"primaryKey" json:"id"`
	UserID    uint            `gorm:"not null" json:"user_id"`
	ProjectID uint            `gorm:"not null" json:"project_id"`
	Balance   decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"balance"`
	UpdatedAt time.Time       `json:"updated_at"`

	// Relations
	User    User              `gorm:"foreignKey:UserID" json:"-"`
	Project FinancingProject  `gorm:"foreignKey:ProjectID" json:"-"`
}

// TableName overrides the table name
func (User) TableName() string {
	return "users"
}

func (UserProfile) TableName() string {
	return "user_profiles"
}

func (VBTCBalance) TableName() string {
	return "vbtc_balances"
}

func (RVBTCBalance) TableName() string {
	return "rvbtc_balances"
}
