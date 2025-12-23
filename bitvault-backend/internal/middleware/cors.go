package middleware

import (
	"bitvault-backend/config"
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

// CORSMiddleware returns configured CORS middleware
func CORSMiddleware() gin.HandlerFunc {
	cfg := cors.DefaultConfig()
	cfg.AllowOrigins = config.AppConfig.CORS.AllowedOrigins
	cfg.AllowMethods = []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"}
	cfg.AllowHeaders = []string{"*"} // Allow all headers including browser security headers
	cfg.ExposeHeaders = []string{"Content-Length", "Content-Type"}
	cfg.AllowCredentials = true

	return cors.New(cfg)
}
