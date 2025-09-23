# Telugu Cinema Hub - Deployment Guide

This guide explains how to deploy the Telugu Cinema Hub application using Docker Compose and CI/CD pipelines.

## 🐳 Docker Setup

### Prerequisites
- Docker (version 20.10+)
- Docker Compose (version 2.0+)
- Node.js (version 18+) for local development

### Quick Start

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd telugu-cinema-hub
```

2. **Build and run with Docker Compose:**
```bash
# Development environment
docker-compose up -d

# Production environment
docker-compose -f docker-compose.prod.yml up -d
```

3. **Access the application:**
- Development: http://localhost:3000
- Production: http://localhost

## 📁 Project Structure

```
telugu-cinema-hub/
├── Dockerfile                 # Multi-stage Docker build
├── docker-compose.yml        # Development environment
├── docker-compose.prod.yml   # Production environment
├── nginx.conf                 # Nginx configuration
├── traefik.yml               # Reverse proxy config
├── .dockerignore             # Docker ignore rules
├── deploy.sh                 # Deployment script
├── .github/workflows/        # GitHub Actions CI/CD
└── monitoring/               # Monitoring configuration
```

## 🔧 Configuration Files Explained

### 1. Dockerfile
- **Multi-stage build**: Optimizes image size
- **Builder stage**: Installs dependencies and builds app
- **Production stage**: Uses Nginx to serve static files
- **Health checks**: Ensures container is running properly
- **Security**: Non-root user, minimal attack surface

### 2. docker-compose.yml (Development)
```yaml
services:
  telugu-cinema-hub:    # Main application
  traefik:              # Reverse proxy (optional)
  postgres:             # Database (development profile)
  redis:                # Caching (development profile)
```

### 3. docker-compose.prod.yml (Production)
```yaml
services:
  app:                  # Production app with resource limits
  prometheus:           # Monitoring metrics
  grafana:              # Monitoring dashboard
```

### 4. nginx.conf
- **SPA routing**: Handles client-side routing
- **Gzip compression**: Reduces bandwidth usage
- **Security headers**: XSS protection, frame options
- **Static asset caching**: Improves performance

## 🚀 CI/CD Pipeline (GitHub Actions)

### Pipeline Stages

1. **Test & Build**
   - Install dependencies
   - Run linting (ESLint)
   - Type checking (TypeScript)
   - Run tests
   - Build application

2. **Docker Build**
   - Build Docker image
   - Push to Docker Hub
   - Cache layers for faster builds

3. **Security Scan**
   - Trivy vulnerability scanning
   - Upload results to GitHub Security

4. **Deploy Staging** (develop branch)
   - Deploy to staging server
   - Health checks

5. **Deploy Production** (main branch)
   - Deploy to production server
   - Health checks
   - Slack notifications

### Required Secrets

Configure these in GitHub repository settings:

```bash
# Docker Hub
DOCKER_USERNAME=your-docker-username
DOCKER_PASSWORD=your-docker-password

# Server SSH Access
STAGING_HOST=staging.telugucinemahub.com
STAGING_USER=deploy
STAGING_SSH_KEY=-----BEGIN OPENSSH PRIVATE KEY-----

PRODUCTION_HOST=telugucinemahub.com
PRODUCTION_USER=deploy
PRODUCTION_SSH_KEY=-----BEGIN OPENSSH PRIVATE KEY-----

# Application URLs
PRODUCTION_URL=https://telugucinemahub.com

# Notifications
SLACK_WEBHOOK=https://hooks.slack.com/...

# Monitoring
GRAFANA_PASSWORD=secure-password
```

## 🛠 Manual Deployment

### Using the Deploy Script

```bash
# Make script executable
chmod +x deploy.sh

# Deploy to different environments
./deploy.sh latest development          # Development
./deploy.sh v1.0.0 staging             # Staging
./deploy.sh latest production --cleanup # Production with cleanup
```

### Manual Docker Commands

```bash
# Build image
docker build -t telugu-cinema-hub:latest .

# Run development
docker-compose up -d

# Run production
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose logs -f telugu-cinema-hub

# Health check
curl -f http://localhost/health

# Stop services
docker-compose down
```

## 🌍 Environment-Specific Configurations

### Development Environment
- **Port**: 3000
- **Hot reload**: Enabled
- **Debug logs**: Enabled
- **Database**: Local PostgreSQL
- **SSL**: Disabled

### Staging Environment
- **Port**: 8080
- **SSL**: Let's Encrypt
- **Database**: Staging PostgreSQL
- **Monitoring**: Basic metrics

### Production Environment
- **Port**: 80/443
- **SSL**: Let's Encrypt
- **CDN**: Cloudflare (recommended)
- **Database**: Production PostgreSQL
- **Monitoring**: Full Prometheus + Grafana
- **Backup**: Automated daily backups

## 📊 Monitoring & Observability

### Metrics (Prometheus)
- Container resource usage
- HTTP request metrics
- Application performance
- Database connections

### Dashboards (Grafana)
- System overview
- Application metrics
- User analytics
- Error rates

### Health Checks
```bash
# Application health
curl http://localhost/health

# Container health
docker ps

# Service logs
docker-compose logs -f
```

## 🔒 Security Considerations

### Container Security
- Non-root user
- Minimal base image (Alpine)
- Regular security scans
- No sensitive data in images

### Network Security
- Reverse proxy (Traefik)
- SSL/TLS encryption
- Security headers
- Rate limiting

### Data Security
- Environment variables for secrets
- Encrypted storage
- Regular backups
- Access logging

## 🚨 Troubleshooting

### Common Issues

1. **Container won't start**
```bash
# Check logs
docker-compose logs telugu-cinema-hub

# Check resource usage
docker stats

# Rebuild image
docker-compose build --no-cache
```

2. **Health check failing**
```bash
# Test health endpoint
curl -v http://localhost/health

# Check nginx config
docker exec telugu-cinema-hub nginx -t
```

3. **Performance issues**
```bash
# Monitor resources
docker stats

# Check system metrics
docker system df

# Clean unused resources
docker system prune -a
```

### Rollback Procedure

```bash
# Automatic rollback (production)
./deploy.sh backup production

# Manual rollback
docker-compose -f docker-compose.prod.yml down
docker tag telugu-cinema-hub:backup-latest telugu-cinema-hub:latest
docker-compose -f docker-compose.prod.yml up -d
```

## 📝 Best Practices

### Development
- Use feature branches
- Run tests before committing
- Follow semantic versioning
- Document changes

### Deployment
- Blue-green deployments
- Database migrations
- Gradual rollouts
- Monitoring alerts

### Maintenance
- Regular updates
- Security patches
- Performance optimization
- Backup verification

## 🆘 Support

For deployment issues:
1. Check logs: `docker-compose logs`
2. Verify configuration
3. Test health endpoints
4. Check resource usage
5. Contact: student@telugucinemahub.com

---

**Note**: This is a student project demonstrating modern DevOps practices for a Telugu cinema booking application.