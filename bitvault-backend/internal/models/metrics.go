package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// Metrics represents protocol metrics snapshot
type Metrics struct {
	ID                 uint            `gorm:"primaryKey" json:"id"`
	TVL                decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"tvl"`
	APR                decimal.Decimal `gorm:"type:decimal(5,2);default:0" json:"apr"`
	TotalHashrate      decimal.Decimal `gorm:"type:decimal(18,2);default:0" json:"total_hashrate"` // EH/s
	RVBTCSupply        decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"rvbtc_supply"`
	TotalStaked        decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"total_staked"`
	ActiveUsers        int             `json:"active_users"`
	MaxTransactionCost decimal.Decimal `gorm:"type:decimal(10,2);default:0" json:"max_transaction_cost"`
	Timestamp          time.Time       `gorm:"default:CURRENT_TIMESTAMP" json:"timestamp"`
}

// DeFiProtocol represents a DeFi protocol integration
type DeFiProtocol struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	Name         string    `gorm:"size:100;not null" json:"name"`
	Color        string    `gorm:"size:50" json:"color"`        // gradient color for UI
	LogoURL      string    `gorm:"size:255" json:"logo_url"`
	Active       bool      `gorm:"default:true" json:"active"`
	DisplayOrder int       `json:"display_order"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

// TableName overrides the table name
func (Metrics) TableName() string {
	return "metrics"
}

func (DeFiProtocol) TableName() string {
	return "defi_protocols"
}
