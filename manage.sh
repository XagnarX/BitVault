#!/bin/bash

# BitVault Service Management Script

set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

echo_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

echo_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Create logs directories if they don't exist
mkdir -p bitvault-backend/logs
mkdir -p bitvault-frontend/logs

case "$1" in
    start)
        echo "🚀 Starting BitVault services..."

        # Build backend
        echo "Building backend..."
        cd bitvault-backend
        go build -o bin/bitvault-backend ./cmd/server
        cd ..
        echo_success "Backend built successfully"

        # Build frontend
        echo "Building frontend..."
        cd bitvault-frontend
        npm run build
        cd ..
        echo_success "Frontend built successfully"

        # Start services with PM2
        pm2 start ecosystem.config.js
        echo_success "Services started with PM2"

        # Show status
        pm2 list
        ;;

    stop)
        echo "🛑 Stopping BitVault services..."
        pm2 stop ecosystem.config.js
        echo_success "Services stopped"
        pm2 list
        ;;

    restart)
        echo "🔄 Restarting BitVault services..."
        pm2 restart ecosystem.config.js
        echo_success "Services restarted"
        pm2 list
        ;;

    status)
        echo "📊 BitVault services status:"
        pm2 list
        ;;

    logs)
        if [ -z "$2" ]; then
            pm2 logs
        else
            pm2 logs "$2"
        fi
        ;;

    build)
        echo "🔨 Building BitVault services..."

        # Build backend
        echo "Building backend..."
        cd bitvault-backend
        go build -o bin/bitvault-backend ./cmd/server
        cd ..
        echo_success "Backend built"

        # Build frontend
        echo "Building frontend..."
        cd bitvault-frontend
        npm run build
        cd ..
        echo_success "Frontend built"
        ;;

    clean)
        echo "🧹 Cleaning up..."
        pm2 delete ecosystem.config.js 2>/dev/null || true
        echo_success "PM2 processes cleaned"
        ;;

    *)
        echo "BitVault Service Manager"
        echo ""
        echo "Usage: $0 {start|stop|restart|status|logs|build|clean}"
        echo ""
        echo "Commands:"
        echo "  start    - Build and start all services"
        echo "  stop     - Stop all services"
        echo "  restart  - Restart all services"
        echo "  status   - Show services status"
        echo "  logs     - Show services logs (optional: specify service name)"
        echo "  build    - Build frontend and backend"
        echo "  clean    - Remove PM2 processes"
        echo ""
        echo "Examples:"
        echo "  $0 start"
        echo "  $0 logs bitvault-backend"
        echo "  $0 restart"
        exit 1
        ;;
esac
