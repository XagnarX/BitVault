package main

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"os"
	"strings"
)

func main() {
	if len(os.Args) < 2 {
		fmt.Println("Usage: go run decode_jwt.go <JWT_TOKEN>")
		fmt.Println("Example: go run decode_jwt.go eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJ3YWxsZXRfYWRkcmVzcyI6IjB4MTIzIn0.xxx")
		os.Exit(1)
	}

	token := os.Args[1]
	parts := strings.Split(token, ".")

	if len(parts) != 3 {
		fmt.Println("❌ Invalid JWT token format. Expected 3 parts separated by '.'")
		os.Exit(1)
	}

	// Decode Header
	fmt.Println("🔹 JWT Token Analysis")
	fmt.Println(strings.Repeat("=", 60))
	
	fmt.Println("\n📋 HEADER:")
	decodeAndPrint(parts[0])

	// Decode Payload
	fmt.Println("\n📦 PAYLOAD:")
	decodeAndPrint(parts[1])

	// Signature (cannot decode, it's encrypted)
	fmt.Println("\n🔐 SIGNATURE:")
	fmt.Printf("   %s (encrypted, cannot decode)\n", parts[2])

	fmt.Println("\n" + strings.Repeat("=", 60))
	fmt.Println("✅ JWT token decoded successfully!")
}

func decodeAndPrint(encoded string) {
	// Add padding if needed
	if padding := len(encoded) % 4; padding > 0 {
		encoded += strings.Repeat("=", 4-padding)
	}

	decoded, err := base64.URLEncoding.DecodeString(encoded)
	if err != nil {
		fmt.Printf("   ❌ Decode error: %v\n", err)
		return
	}

	// Pretty print JSON
	var data interface{}
	if err := json.Unmarshal(decoded, &data); err != nil {
		fmt.Printf("   Raw: %s\n", string(decoded))
		return
	}

	prettyJSON, err := json.MarshalIndent(data, "   ", "  ")
	if err != nil {
		fmt.Printf("   %s\n", string(decoded))
		return
	}

	fmt.Println("   " + string(prettyJSON))
}
