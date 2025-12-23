package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// FinancingProject represents a financing project
type FinancingProject struct {
	ID           uint            `gorm:"primaryKey" json:"id"`
	Name         string          `gorm:"size:255;not null" json:"name"`
	Description  string          `gorm:"type:text" json:"description"`
	TotalAmount  decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"total_amount"`
	RaisedAmount decimal.Decimal `gorm:"type:decimal(18,8);default:0" json:"raised_amount"`
	APR          decimal.Decimal `gorm:"type:decimal(5,2);not null" json:"apr"`
	Hashrate     decimal.Decimal `gorm:"type:decimal(18,2)" json:"hashrate"` // EH/s
	StartTime    *time.Time      `json:"start_time,omitempty"`
	EndTime      *time.Time      `json:"end_time,omitempty"`
	Status       string          `gorm:"size:20;default:'active'" json:"status"` // active, completed, cancelled
	CreatedAt    time.Time       `json:"created_at"`
	UpdatedAt    time.Time       `json:"updated_at"`
}

// FinancingInvestment represents an investment in a financing project
type FinancingInvestment struct {
	ID          uint            `gorm:"primaryKey" json:"id"`
	ProjectID   uint            `gorm:"not null" json:"project_id"`
	UserID      uint            `gorm:"not null" json:"user_id"`
	BTCAmount   decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"btc_amount"`
	RVBTCAmount decimal.Decimal `gorm:"type:decimal(18,8);not null" json:"rvbtc_amount"`
	InvestTime  time.Time       `gorm:"default:CURRENT_TIMESTAMP" json:"invest_time"`
	Status      string          `gorm:"size:20;default:'active'" json:"status"` // active, redeemed, cancelled
	CreatedAt   time.Time       `json:"created_at"`
	UpdatedAt   time.Time       `json:"updated_at"`

	// Relations
	Project FinancingProject `gorm:"foreignKey:ProjectID" json:"project,omitempty"`
	User    User             `gorm:"foreignKey:UserID" json:"-"`
}

// TableName overrides the table name
func (FinancingProject) TableName() string {
	return "financing_projects"
}

func (FinancingInvestment) TableName() string {
	return "financing_investments"
}

// RWAPoolStats represents RWA financing pool statistics
type RWAPoolStats struct {
	TotalFinancing     string `json:"total_financing"`      // Total rvBTC financing amount
	TotalFinancers     int    `json:"total_financers"`      // Number of financers
	CurrentRaised      string `json:"current_raised"`       // Current raised BTC amount
	ProgressPercentage int    `json:"progress_percentage"`  // Progress percentage
	Participants       int    `json:"participants"`         // Number of participants
	DiscountRate       string `json:"discount_rate"`        // Current discount rate (e.g., "0.7:1")
}

// RWAApplication represents an RWA financing application
type RWAApplication struct {
	ID            string          `json:"id"`
	Email         string          `json:"email"`
	Telegram      string          `json:"telegram"`
	EmailAlt      string          `json:"email_alt"`
	TargetAmount  decimal.Decimal `json:"target_amount"`
	MinerDetails  string          `json:"miner_details"`
	Status        string          `json:"status"` // pending, approved, rejected
	CreatedAt     time.Time       `json:"created_at"`
	UpdatedAt     time.Time       `json:"updated_at"`
}
