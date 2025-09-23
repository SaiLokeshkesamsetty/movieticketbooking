#!/bin/bash

# Telugu Cinema Hub Deployment Script
# Author: Student Developer
# Description: Automated deployment script for Telugu Cinema Hub

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="telugu-cinema-hub"
DOCKER_IMAGE="telugu-cinema-hub"
DOCKER_TAG=${1:-latest}
ENVIRONMENT=${2:-development}

# Functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    log_success "Docker and Docker Compose are installed"
}

# Build the application
build_app() {
    log_info "Building Telugu Cinema Hub application..."
    
    # Build Docker image
    docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} .
    
    if [ $? -eq 0 ]; then
        log_success "Docker image built successfully"
    else
        log_error "Failed to build Docker image"
        exit 1
    fi
}

# Deploy based on environment
deploy() {
    case $ENVIRONMENT in
        "development"|"dev")
            deploy_development
            ;;
        "staging"|"stage")
            deploy_staging
            ;;
        "production"|"prod")
            deploy_production
            ;;
        *)
            log_error "Unknown environment: $ENVIRONMENT"
            log_info "Available environments: development, staging, production"
            exit 1
            ;;
    esac
}

# Development deployment
deploy_development() {
    log_info "Deploying to development environment..."
    
    # Stop existing containers
    docker-compose down --remove-orphans
    
    # Start new containers
    docker-compose up -d --build
    
    # Wait for containers to be ready
    sleep 10
    
    # Health check
    if curl -f http://localhost:3000 > /dev/null 2>&1; then
        log_success "Development deployment successful!"
        log_info "Application available at: http://localhost:3000"
    else
        log_error "Development deployment failed - health check failed"
        exit 1
    fi
}

# Staging deployment
deploy_staging() {
    log_info "Deploying to staging environment..."
    
    # Use staging compose file
    docker-compose -f docker-compose.yml -f docker-compose.staging.yml down --remove-orphans
    docker-compose -f docker-compose.yml -f docker-compose.staging.yml up -d --build
    
    sleep 15
    
    if curl -f http://localhost:8080 > /dev/null 2>&1; then
        log_success "Staging deployment successful!"
        log_info "Application available at: http://localhost:8080"
    else
        log_error "Staging deployment failed"
        exit 1
    fi
}

# Production deployment
deploy_production() {
    log_info "Deploying to production environment..."
    
    # Backup current deployment
    backup_production
    
    # Deploy new version
    docker-compose -f docker-compose.prod.yml down --remove-orphans
    docker-compose -f docker-compose.prod.yml up -d
    
    sleep 30
    
    # Production health check
    if curl -f http://localhost > /dev/null 2>&1; then
        log_success "Production deployment successful!"
        log_info "Application is now live!"
    else
        log_error "Production deployment failed"
        log_warning "Rolling back to previous version..."
        rollback_production
        exit 1
    fi
}

# Backup production
backup_production() {
    log_info "Creating backup of current production deployment..."
    
    # Tag current image as backup
    docker tag ${DOCKER_IMAGE}:latest ${DOCKER_IMAGE}:backup-$(date +%Y%m%d-%H%M%S)
    
    log_success "Backup created successfully"
}

# Rollback production
rollback_production() {
    log_info "Rolling back production deployment..."
    
    # Get latest backup
    BACKUP_IMAGE=$(docker images ${DOCKER_IMAGE} --format "table {{.Tag}}" | grep backup | head -1)
    
    if [ -n "$BACKUP_IMAGE" ]; then
        docker tag ${DOCKER_IMAGE}:${BACKUP_IMAGE} ${DOCKER_IMAGE}:latest
        docker-compose -f docker-compose.prod.yml up -d --force-recreate
        log_success "Rollback completed"
    else
        log_error "No backup image found for rollback"
    fi
}

# Cleanup old images and containers
cleanup() {
    log_info "Cleaning up old Docker images and containers..."
    
    # Remove unused images
    docker image prune -f
    
    # Remove stopped containers
    docker container prune -f
    
    # Remove unused volumes
    docker volume prune -f
    
    log_success "Cleanup completed"
}

# Main execution
main() {
    echo "============================================"
    echo "Telugu Cinema Hub Deployment Script"
    echo "============================================"
    
    log_info "Starting deployment process..."
    log_info "Environment: $ENVIRONMENT"
    log_info "Docker Tag: $DOCKER_TAG"
    
    check_docker
    build_app
    deploy
    
    if [ "$3" = "--cleanup" ]; then
        cleanup
    fi
    
    echo "============================================"
    log_success "Deployment process completed!"
    echo "============================================"
}

# Help function
show_help() {
    echo "Telugu Cinema Hub Deployment Script"
    echo ""
    echo "Usage: $0 [DOCKER_TAG] [ENVIRONMENT] [OPTIONS]"
    echo ""
    echo "Arguments:"
    echo "  DOCKER_TAG    Docker image tag (default: latest)"
    echo "  ENVIRONMENT   Target environment (development|staging|production)"
    echo ""
    echo "Options:"
    echo "  --cleanup     Clean up old Docker images after deployment"
    echo "  --help        Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                                    # Deploy latest to development"
    echo "  $0 v1.0.0 production                 # Deploy v1.0.0 to production"
    echo "  $0 latest staging --cleanup           # Deploy to staging with cleanup"
    echo ""
}

# Check for help flag
if [ "$1" = "--help" ] || [ "$1" = "-h" ]; then
    show_help
    exit 0
fi

# Make script executable and run
chmod +x "$0"
main