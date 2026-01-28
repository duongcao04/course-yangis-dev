package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port string
	// You can add other config variables here later (e.g., JWT_SECRET)
}

func LoadConfig() *Config {
	// 1. Load .env file (if it exists)
	// It's okay if it fails (e.g., in production/Docker where env vars are set by the OS)
	if err := godotenv.Load(); err != nil {
		log.Println("Warning: No .env file found")
	}

	// 2. Read from Environment Variables
	port := os.Getenv("SERVER_PORT")
	if port == "" {
		port = "8080" // Default fallback if .env is missing
	}

	return &Config{
		Port: port,
	}
}