# 🐳 Docker Setup Guide for Telugu Cinema Hub

## Complete Step-by-Step Process

### 1. Prerequisites Installation

**For Windows:**
```bash
# Install Docker Desktop from https://docker.com/products/docker-desktop
# Install Git Bash or WSL2
# Install Node.js from https://nodejs.org (version 18+)
```

**For Ubuntu/Linux:**
```bash
# Update packages
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo apt install docker-compose-plugin

# Install Node.js (using NodeSource)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Logout and login to apply docker group changes
```

**For macOS:**
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Docker Desktop
brew install --cask docker

# Install Node.js
brew install node@18
```

### 2. Project Setup

```bash
# Clone your project (replace with your actual repo URL)
git clone https://github.com/yourusername/telugu-cinema-hub.git
cd telugu-cinema-hub

# Make deployment script executable
chmod +x deploy.sh

# Verify Docker installation
docker --version
docker-compose --version
node --version
npm --version
```

### 3. Build and Run

**Option A: Using Docker Compose (Recommended)**
```bash
# Development environment (with hot reload)
docker-compose up -d

# Check if containers are running
docker-compose ps

# View logs
docker-compose logs -f telugu-cinema-hub

# Access application at http://localhost:3000
```

**Option B: Using Deployment Script**
```bash
# Development deployment
./deploy.sh latest development

# Staging deployment
./deploy.sh latest staging

# Production deployment
./deploy.sh latest production
```

**Option C: Manual Docker Commands**
```bash
# Build the image
docker build -t telugu-cinema-hub:latest .

# Run the container
docker run -d -p 3000:80 --name telugu-cinema-hub telugu-cinema-hub:latest

# Check container status
docker ps

# View logs
docker logs telugu-cinema-hub
```

### 4. Environment-Specific Deployments

#### Development Environment
```bash
# Start development with all services
docker-compose --profile development up -d

# Services included:
# - Main application (port 3000)
# - PostgreSQL database (port 5432)
# - Redis cache (port 6379)
# - Traefik reverse proxy (port 8080)
```

#### Staging Environment
```bash
# Start staging environment
docker-compose -f docker-compose.yml -f docker-compose.staging.yml up -d

# Access staging at http://localhost:8080
```

#### Production Environment
```bash
# Start production with monitoring
docker-compose -f docker-compose.prod.yml up -d

# Services included:
# - Main application (port 80)
# - Prometheus monitoring (port 9090)
# - Grafana dashboard (port 3001)
```

### 5. Container Management

**View Running Containers:**
```bash
# List all containers
docker ps

# List all containers (including stopped)
docker ps -a

# Check container resource usage
docker stats
```

**Container Logs:**
```bash
# View logs for specific service
docker-compose logs telugu-cinema-hub

# Follow logs in real-time
docker-compose logs -f telugu-cinema-hub

# View logs for all services
docker-compose logs

# View last 100 lines
docker-compose logs --tail 100 telugu-cinema-hub
```

**Stop and Remove:**
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Stop and remove everything including images
docker-compose down --rmi all -v --remove-orphans
```

### 6. Health Checks and Monitoring

**Application Health:**
```bash
# Check if app is responding
curl -f http://localhost:3000

# Check health endpoint (if implemented)
curl -f http://localhost:3000/health

# Check with detailed headers
curl -I http://localhost:3000
```

**Container Health:**
```bash
# Check container health status
docker inspect telugu-cinema-hub | grep -i health

# View container resource usage
docker stats telugu-cinema-hub --no-stream

# Check container processes
docker exec telugu-cinema-hub ps aux
```

**Monitoring Access:**
```bash
# Access Grafana dashboard (production)
# http://localhost:3001 (admin/password from environment)

# Access Prometheus (production)
# http://localhost:9090

# Access Traefik dashboard (development)
# http://localhost:8080
```

### 7. Troubleshooting

**Common Issues and Solutions:**

1. **Port Already in Use:**
```bash
# Check what's using the port
sudo netstat -tulpn | grep :3000

# Kill process using port
sudo kill -9 <PID>

# Or use different port
docker run -p 3001:80 telugu-cinema-hub
```

2. **Container Won't Start:**
```bash
# Check container logs
docker logs telugu-cinema-hub

# Check if image exists
docker images | grep telugu-cinema-hub

# Rebuild without cache
docker build --no-cache -t telugu-cinema-hub .
```

3. **Build Failures:**
```bash
# Clean Docker cache
docker system prune -a

# Remove all containers and images
docker container prune -f
docker image prune -a -f

# Restart Docker service (Linux)
sudo systemctl restart docker
```

4. **Permission Errors (Linux):**
```bash
# Add user to docker group
sudo usermod -aG docker $USER

# Change ownership of Docker socket
sudo chown $USER /var/run/docker.sock

# Logout and login again
```

5. **Memory/Resource Issues:**
```bash
# Check system resources
free -h
df -h

# Increase Docker memory (Docker Desktop)
# Settings > Resources > Advanced > Memory

# Clean up unused resources
docker system prune -a --volumes
```

### 8. Development Workflow

**Hot Reload Development:**
```bash
# Start development with source code mounting
docker-compose up -d

# Make changes to source code
# Container automatically rebuilds and reloads
```

**Database Access:**
```bash
# Connect to PostgreSQL (development)
docker exec -it postgres-cinema psql -U cinema_user -d cinema_hub

# Connect to Redis (development)
docker exec -it redis-cinema redis-cli
```

**File Access:**
```bash
# Copy files from container
docker cp telugu-cinema-hub:/usr/share/nginx/html ./build-output

# Execute commands in container
docker exec -it telugu-cinema-hub /bin/sh

# View container filesystem
docker exec telugu-cinema-hub ls -la /usr/share/nginx/html
```

### 9. Performance Optimization

**Image Size Optimization:**
```bash
# Check image size
docker images | grep telugu-cinema-hub

# Use multi-stage builds (already implemented)
# Minimize layers in Dockerfile
# Use .dockerignore to exclude unnecessary files
```

**Container Resources:**
```bash
# Set resource limits in docker-compose.yml
deploy:
  resources:
    limits:
      cpus: '0.50'
      memory: 512M
```

**Caching:**
```bash
# Use BuildKit for better caching
export DOCKER_BUILDKIT=1
docker build -t telugu-cinema-hub .

# Use registry cache
docker build --cache-from telugu-cinema-hub:latest -t telugu-cinema-hub .
```

### 10. Production Deployment Checklist

- [ ] SSL certificates configured
- [ ] Environment variables set
- [ ] Database migrations run
- [ ] Health checks configured
- [ ] Monitoring setup (Prometheus/Grafana)
- [ ] Log aggregation configured
- [ ] Backup strategy implemented
- [ ] Load balancer configured (if needed)
- [ ] CDN setup (if needed)
- [ ] Security scans passed

### 11. Backup and Recovery

**Database Backup:**
```bash
# Backup PostgreSQL
docker exec postgres-cinema pg_dump -U cinema_user cinema_hub > backup.sql

# Restore PostgreSQL
docker exec -i postgres-cinema psql -U cinema_user -d cinema_hub < backup.sql
```

**Application Backup:**
```bash
# Backup Docker volumes
docker run --rm -v cinema_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/postgres_backup.tar.gz /data

# Restore Docker volumes
docker run --rm -v cinema_postgres_data:/data -v $(pwd):/backup alpine tar xzf /backup/postgres_backup.tar.gz -C /
```

---

## Quick Commands Reference

```bash
# Start development
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# Clean everything
docker-compose down -v --rmi all --remove-orphans
docker system prune -a --volumes

# Health check
curl -f http://localhost:3000

# Shell into container
docker exec -it telugu-cinema-hub /bin/sh
```

This completes your Docker setup! The application should now be running and accessible at the specified ports.