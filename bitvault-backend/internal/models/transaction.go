package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// Transaction represents a transaction record
type Transaction struct {
	ID            uint            `gorm:"primaryKey" json:"id"`
	UserID        uint            `gorm:"not null" json:"user_id"`
	WalletAddress string          `gorm:"size:62;not null" json:"wallet_address"`
	Type          string          `gorm:"size:20;not null" json:"type"`       // stake, airdrop, swap, redeem, withdraw
	Amount      decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"amount"`
	Currency    string          `gorm:"size:10" json:"currency"`            // BTC, vBTC, rVBTC
	Direction   string          `gorm:"size:10;default:'in'" json:"direction"` // in (加), out (减)
	Status      string          `gorm:"size:20" json:"status"`              // pending, completed, failed
	TxHash      string          `gorm:"size:66" json:"tx_hash,omitempty"`
	Description string          `gorm:"size:200" json:"description,omitempty"` // Transaction description
	RelatedID   uint            `json:"related_id,omitempty"`               // stake_id, investment_id, withdrawal_id
	CreatedAt   time.Time       `gorm:"default:CURRENT_TIMESTAMP" json:"created_at"`

	// Relations
	User User `gorm:"foreignKey:UserID" json:"-"`
}

// TableName overrides the table name
func (Transaction) TableName() string {
	return "transactions"
}
