# BitVault PM2 Process Management

## Prerequisites

Install PM2 globally:
```bash
npm install -g pm2
```

## Quick Start

### Start all services:
```bash
./manage.sh start
```

This will:
1. Build the Go backend
2. Build the Next.js frontend
3. Start both services with PM2

### Stop all services:
```bash
./manage.sh stop
```

### Restart all services:
```bash
./manage.sh restart
```

### Check status:
```bash
./manage.sh status
# or
pm2 list
```

### View logs:
```bash
# All logs
./manage.sh logs

# Backend logs only
./manage.sh logs bitvault-backend

# Frontend logs only
./manage.sh logs bitvault-frontend
```

### Build without starting:
```bash
./manage.sh build
```

### Clean up PM2 processes:
```bash
./manage.sh clean
```

## Manual PM2 Commands

### Start services:
```bash
pm2 start ecosystem.config.js
```

### Stop services:
```bash
pm2 stop ecosystem.config.js
```

### Restart services:
```bash
pm2 restart ecosystem.config.js
```

### Delete services:
```bash
pm2 delete ecosystem.config.js
```

### Monitor services:
```bash
pm2 monit
```

### View detailed info:
```bash
pm2 info bitvault-backend
pm2 info bitvault-frontend
```

### Save PM2 process list (persist across reboots):
```bash
pm2 save
```

### Setup PM2 to start on system boot:
```bash
pm2 startup
# Follow the instructions printed by the command
```

## Service Configuration

### Backend
- **Port**: 10112
- **Binary**: `./bitvault-backend/bin/bitvault-backend`
- **Logs**: `./bitvault-backend/logs/`

### Frontend
- **Port**: 3000
- **Command**: `npm start`
- **Logs**: `./bitvault-frontend/logs/`

## Troubleshooting

### Port already in use
```bash
# Find and kill process on port
lsof -ti:10112 | xargs kill -9  # Backend
lsof -ti:3000 | xargs kill -9   # Frontend
```

### PM2 not found
```bash
npm install -g pm2
```

### Check logs for errors
```bash
pm2 logs --err
```

### Reset PM2
```bash
pm2 kill
pm2 start ecosystem.config.js
```
