package main

import (
	"log"

	"bitvault-backend/config"
	"bitvault-backend/internal/api"
	"bitvault-backend/internal/middleware"
	"github.com/gin-gonic/gin"
)

func main() {
	// Load configuration
	if err := config.Load(); err != nil {
		log.Fatal("Failed to load configuration:", err)
	}

	log.Printf("Starting BitVault Backend (Mock Mode: %v)", config.AppConfig.Mock.Enabled)

	// Set Gin mode
	gin.SetMode(config.AppConfig.Server.GinMode)

	// Initialize Gin router
	router := gin.Default()

	// Apply middleware
	router.Use(middleware.CORSMiddleware())

	// API routes
	setupRoutes(router)

	// Start server
	port := config.AppConfig.Server.Port
	log.Printf("Server starting on port %s...", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}

func setupRoutes(router *gin.Engine) {
	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"status":  "ok",
			"message": "BitVault API is running (Mock Mode)",
		})
	})

	// Initialize handlers
	authHandler := api.NewAuthHandler()
	stakeHandler := api.NewStakeHandler()
	metricsHandler := api.NewMetricsHandler()
	defiHandler := api.NewDeFiHandler()
	withdrawalHandler := api.NewWithdrawalHandler()
	transactionHandler := api.NewTransactionHandler()
	rwaHandler := api.NewRWAFinanceHandler()

	// API v1 routes
	v1 := router.Group("/api/v1")
	{
		// Auth routes (public)
		auth := v1.Group("/auth")
		{
			auth.GET("/message", authHandler.GetMessage)
			auth.POST("/login", authHandler.Login)
		}

		// Public routes
		v1.GET("/metrics/realtime", metricsHandler.GetRealtime)
		v1.GET("/defi/protocols", defiHandler.GetProtocols)
		
		// RWA Finance routes (public)
		rwa := v1.Group("/rwa")
		{
			rwa.GET("/pool-stats", rwaHandler.GetPoolStats)
			rwa.POST("/applications", rwaHandler.SubmitApplication)
		}

		// Protected routes (require authentication)
		protected := v1.Group("")
		protected.Use(middleware.AuthMiddleware())
		{
			// Stake routes
			stake := protected.Group("/stake")
			{
				stake.POST("", stakeHandler.CreateStake)
				stake.GET("/balance", stakeHandler.GetBalance)
				stake.GET("/history", stakeHandler.GetHistory)
				stake.GET("/orders", stakeHandler.GetOrders)
				stake.GET("/:id", stakeHandler.GetDetail)
			}

			// Withdrawal routes
			withdrawal := protected.Group("/withdrawal")
			{
				withdrawal.POST("", withdrawalHandler.CreateWithdrawal)
				withdrawal.GET("/history", withdrawalHandler.GetHistory)
			}

			// Transaction routes
			transactions := protected.Group("/transactions")
			{
				transactions.GET("/history", transactionHandler.GetHistory)
			}
		}
	}

	log.Println("Routes initialized successfully")
}
