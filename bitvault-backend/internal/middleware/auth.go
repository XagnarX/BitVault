package middleware

import (
	"strings"

	"bitvault-backend/pkg/utils"
	"github.com/gin-gonic/gin"
)

// AuthMiddleware validates JWT token
func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			utils.UnauthorizedResponse(c, "Authorization header required")
			c.Abort()
			return
		}

		// Extract token from "Bearer <token>"
		parts := strings.Split(authHeader, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			utils.UnauthorizedResponse(c, "Invalid authorization header format")
			c.Abort()
			return
		}

		tokenString := parts[1]
		claims, err := utils.ValidateToken(tokenString)
		if err != nil {
			utils.UnauthorizedResponse(c, "Invalid or expired token")
			c.Abort()
			return
		}

		// Set wallet address in context
		c.Set("wallet_address", claims.WalletAddress)
		c.Next()
	}
}

// GetWalletAddress extracts wallet address from context
func GetWalletAddress(c *gin.Context) string {
	if walletAddress, exists := c.Get("wallet_address"); exists {
		return walletAddress.(string)
	}
	return ""
}
