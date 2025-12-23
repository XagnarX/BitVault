# BitVault Backend API

Go backend service for BitVault - BTC Liquid Staking & RWA Financing Platform

## Tech Stack

- **Framework**: Gin
- **Database**: PostgreSQL
- **Language**: Go 1.21+

## Project Structure

```
bitvault-backend/
├── cmd/
│   └── server/          # Main application entry point
├── internal/
│   ├── api/            # API handlers
│   ├── models/         # Database models
│   ├── repository/     # Data access layer
│   ├── service/        # Business logic
│   └── middleware/     # HTTP middleware
├── config/             # Configuration management
├── migrations/         # Database migrations
└── pkg/                # Shared packages
    ├── database/       # Database connection
    └── utils/          # Utility functions
```

## Setup

### 1. Prerequisites

- Go 1.21 or higher
- PostgreSQL 14+
- Git

### 2. Install Dependencies

```bash
cd bitvault-backend
go mod download
```

### 3. Configuration

Copy the example environment file and update values:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=bitvault
DB_PASSWORD=your_password
DB_NAME=bitvault_db
```

### 4. Database Setup

Create the PostgreSQL database:

```sql
CREATE DATABASE bitvault_db;
CREATE USER bitvault WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE bitvault_db TO bitvault;
```

The application will auto-migrate tables on startup.

### 5. Run the Server

```bash
go run cmd/server/main.go
```

The server will start on `http://localhost:8080`

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Authentication
- `POST /api/v1/auth/nonce` - Get signing nonce
- `POST /api/v1/auth/verify` - Verify wallet signature

### Staking
- `POST /api/v1/stake` - Stake BTC
- `GET /api/v1/stake/balance` - Get vBTC balance
- `GET /api/v1/stake/history` - Stake history
- `POST /api/v1/stake/redeem` - Redeem vBTC

### Financing
- `GET /api/v1/financing/projects` - List projects
- `GET /api/v1/financing/projects/:id` - Project details
- `POST /api/v1/financing/invest` - Invest in project
- `GET /api/v1/financing/my-investments` - My investments

### Withdrawal
- `POST /api/v1/withdraw` - Create withdrawal
- `GET /api/v1/withdraw/history` - Withdrawal history
- `GET /api/v1/withdraw/status/:id` - Check status

### Metrics
- `GET /api/v1/metrics/realtime` - Real-time metrics (TVL, APR, etc.)
- `GET /api/v1/metrics/history` - Historical data

### History
- `GET /api/v1/history/transactions` - Transaction history
- `GET /api/v1/history/rewards` - Rewards history

### DeFi Protocols
- `GET /api/v1/defi/protocols` - List DeFi protocols

## Development

### Run Tests

```bash
go test ./...
```

### Build

```bash
go build -o bin/server cmd/server/main.go
```

### Docker (Coming Soon)

```bash
docker-compose up
```

## Features

### Phase 1 (Current)
- [x] Project setup
- [x] Database models
- [x] JWT authentication
- [x] Basic middleware
- [ ] Auth API
- [ ] Staking API
- [ ] Metrics API

### Phase 2 (Planned)
- [ ] Financing API
- [ ] Withdrawal API
- [ ] History API
- [ ] Admin API

### Phase 3 (Future)
- [ ] Blockchain integration
- [ ] Real-time notifications
- [ ] Advanced analytics

## Database Models

- **User** - User accounts with wallet addresses
- **Stake** - Staking records
- **VBTCBalance** - vBTC balances
- **FinancingProject** - Financing projects
- **FinancingInvestment** - Investment records
- **RVBTCBalance** - rVBTC balances
- **Withdrawal** - Withdrawal requests
- **Transaction** - Transaction history
- **Metrics** - Protocol metrics
- **DeFiProtocol** - DeFi protocol integrations

## Security

- JWT-based authentication
- CORS protection
- SQL injection prevention (via GORM)
- Environment variable management

## License

Proprietary - BitVault Project

## Contact

For questions or support, contact the BitVault team.
