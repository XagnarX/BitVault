package utils

import (
	"errors"
	"log"
	"time"

	"bitvault-backend/config"
	"github.com/golang-jwt/jwt/v5"
)

type Claims struct {
	WalletAddress string `json:"wallet_address"`
	jwt.RegisteredClaims
}

// GenerateToken generates a JWT token for a wallet
func GenerateToken(walletAddress string) (string, error) {
	cfg := config.AppConfig.JWT

	claims := Claims{
		WalletAddress: walletAddress,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(cfg.ExpiresIn)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	log.Printf("🔐 [JWT Generate] Creating token for wallet=%s", walletAddress)
	log.Printf("   ├─ Expires: %s", claims.ExpiresAt.Time.Format(time.RFC3339))
	log.Printf("   ├─ IssuedAt: %s", claims.IssuedAt.Time.Format(time.RFC3339))

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	signedToken, err := token.SignedString([]byte(cfg.Secret))

	if err != nil {
		log.Printf("   └─ ❌ Token generation failed: %v", err)
		return "", err
	}

	log.Printf("   └─ ✅ Token generated successfully")
	log.Printf("      Token: %s", signedToken)

	return signedToken, nil
}

// ValidateToken validates a JWT token and returns the claims
func ValidateToken(tokenString string) (*Claims, error) {
	cfg := config.AppConfig.JWT

	log.Printf("🔓 [JWT Validate] Validating token...")
	log.Printf("   Token: %s", tokenString)

	token, err := jwt.ParseWithClaims(tokenString, &Claims{}, func(token *jwt.Token) (interface{}, error) {
		return []byte(cfg.Secret), nil
	})

	if err != nil {
		log.Printf("   └─ ❌ Token parsing failed: %v", err)
		return nil, err
	}

	if claims, ok := token.Claims.(*Claims); ok && token.Valid {
		log.Printf("   ├─ ✅ Token valid")
		log.Printf("   ├─ wallet_address: %s", claims.WalletAddress)
		log.Printf("   ├─ Expires: %s", claims.ExpiresAt.Time.Format(time.RFC3339))
		log.Printf("   └─ IssuedAt: %s", claims.IssuedAt.Time.Format(time.RFC3339))
		return claims, nil
	}

	log.Printf("   └─ ❌ Invalid token claims")
	return nil, errors.New("invalid token")
}
