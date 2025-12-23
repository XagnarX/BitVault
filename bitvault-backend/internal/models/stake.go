package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// Stake represents a staking record
type Stake struct {
	ID            uint            `gorm:"primaryKey" json:"id"`
	UserID        uint            `gorm:"not null" json:"user_id"`
	WalletAddress string          `gorm:"size:62;not null" json:"wallet_address"`
	BTCAmount     decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"btc_amount"`
	VBTCAmount decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"vbtc_amount"`
	APR        decimal.Decimal `gorm:"type:decimal(5,2)" json:"apr"`
	StakeTime  time.Time       `gorm:"default:CURRENT_TIMESTAMP" json:"stake_time"`
	Status     string          `gorm:"size:20;default:'active'" json:"status"` // active, redeemed, cancelled
	TxHash     string          `gorm:"size:66" json:"tx_hash,omitempty"`
	CreatedAt  time.Time       `json:"created_at"`
	UpdatedAt  time.Time       `json:"updated_at"`

	// Relations
	User User `gorm:"foreignKey:UserID" json:"-"`
}

// TableName overrides the table name
func (Stake) TableName() string {
	return "stakes"
}
