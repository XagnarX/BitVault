package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// Withdrawal represents a withdrawal request
type Withdrawal struct {
	ID                  uint            `gorm:"primaryKey" json:"id"`
	UserID              uint            `gorm:"not null" json:"user_id"`
	UserWalletAddress   string          `gorm:"size:62;not null" json:"user_wallet_address"`
	Amount              decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"amount"`
	WalletAddress string          `gorm:"size:42;not null" json:"wallet_address"`
	Status        string          `gorm:"size:20;default:'pending'" json:"status"` // pending, processing, completed, rejected
	CreatedAt     time.Time       `gorm:"default:CURRENT_TIMESTAMP" json:"created_at"`
	ProcessedAt   *time.Time      `json:"processed_at,omitempty"`
	TxHash        string          `gorm:"size:66" json:"tx_hash,omitempty"`
	Remark        string          `gorm:"type:text" json:"remark,omitempty"`

	// Relations
	User User `gorm:"foreignKey:UserID" json:"-"`
}

// TableName overrides the table name
func (Withdrawal) TableName() string {
	return "withdrawals"
}
