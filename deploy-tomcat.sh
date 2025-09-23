#!/bin/bash

# Telugu Cinema Hub - Tomcat Deployment Script
# This script deploys the React application to Tomcat server

# Configuration
PROJECT_NAME="Telugu Cinema Hub"
TOMCAT_PATH="/opt/tomcat/webapps/cinema-hub"
BUILD_PATH="./dist"
BACKUP_PREFIX="${TOMCAT_PATH}-backup"
WEB_XML_PATH="./web.xml"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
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

# Function to check if Tomcat is running
check_tomcat() {
    log_info "Checking Tomcat status..."
    if pgrep -f "catalina" > /dev/null; then
        log_info "Tomcat is running on port 9090"
        return 0
    else
        log_warning "Tomcat does not appear to be running"
        return 1
    fi
}

# Function to create backup
create_backup() {
    if [ -d "$TOMCAT_PATH" ]; then
        BACKUP_DIR="${BACKUP_PREFIX}-$(date +%Y%m%d-%H%M%S)"
        log_info "Creating backup: $BACKUP_DIR"
        sudo mv "$TOMCAT_PATH" "$BACKUP_DIR"
        log_success "Backup created successfully"
    else
        log_info "No existing deployment found, skipping backup"
    fi
}

# Function to cleanup old backups (keep last 5)
cleanup_backups() {
    log_info "Cleaning up old backups..."
    sudo ls -dt ${BACKUP_PREFIX}-* 2>/dev/null | tail -n +6 | xargs -r sudo rm -rf
    log_success "Old backups cleaned up"
}

# Function to deploy application
deploy_app() {
    log_info "Starting deployment to Tomcat..."
    
    # Check if build directory exists
    if [ ! -d "$BUILD_PATH" ]; then
        log_error "Build directory $BUILD_PATH not found!"
        log_error "Please run 'npm run build' first"
        exit 1
    fi
    
    # Create deployment directory
    log_info "Creating deployment directory..."
    sudo mkdir -p "$TOMCAT_PATH"
    sudo mkdir -p "$TOMCAT_PATH/WEB-INF"
    
    # Copy build files
    log_info "Copying application files..."
    sudo cp -r "$BUILD_PATH"/* "$TOMCAT_PATH/"
    
    # Copy web.xml if it exists
    if [ -f "$WEB_XML_PATH" ]; then
        log_info "Copying web.xml configuration..."
        sudo cp "$WEB_XML_PATH" "$TOMCAT_PATH/WEB-INF/"
    else
        log_warning "web.xml not found, creating basic configuration..."
        create_basic_webxml
    fi
    
    # Set proper permissions
    log_info "Setting permissions..."
    sudo chown -R tomcat:tomcat "$TOMCAT_PATH" 2>/dev/null || sudo chown -R $(whoami):$(whoami) "$TOMCAT_PATH"
    sudo chmod -R 755 "$TOMCAT_PATH"
    
    log_success "Application deployed successfully!"
}

# Function to create basic web.xml if not exists
create_basic_webxml() {
    sudo tee "$TOMCAT_PATH/WEB-INF/web.xml" > /dev/null <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<web-app xmlns="http://java.sun.com/xml/ns/javaee"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://java.sun.com/xml/ns/javaee
         http://java.sun.com/xml/ns/javaee/web-app_3_0.xsd"
         version="3.0">
    
    <display-name>Telugu Cinema Hub</display-name>
    
    <welcome-file-list>
        <welcome-file>index.html</welcome-file>
    </welcome-file-list>
    
    <error-page>
        <error-code>404</error-code>
        <location>/index.html</location>
    </error-page>
    
</web-app>
EOF
    log_info "Basic web.xml created"
}

# Function to perform health check
health_check() {
    log_info "Performing health check..."
    
    # Wait for deployment to be ready
    sleep 5
    
    # Check if application is accessible
    local max_attempts=5
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        log_info "Health check attempt $attempt/$max_attempts..."
        
        if curl -f -s -o /dev/null http://localhost:9090/cinema-hub/; then
            log_success "Health check passed! Application is running."
            log_success "Access your application at: http://localhost:9090/cinema-hub"
            return 0
        else
            log_warning "Health check failed, retrying in 10 seconds..."
            sleep 10
            ((attempt++))
        fi
    done
    
    log_error "Health check failed after $max_attempts attempts"
    log_error "Please check Tomcat logs: tail -f /opt/tomcat/logs/catalina.out"
    return 1
}

# Function to rollback to previous version
rollback() {
    log_warning "Rolling back to previous version..."
    
    LATEST_BACKUP=$(sudo ls -dt ${BACKUP_PREFIX}-* 2>/dev/null | head -n1)
    
    if [ -n "$LATEST_BACKUP" ]; then
        log_info "Rolling back to: $LATEST_BACKUP"
        sudo rm -rf "$TOMCAT_PATH"
        sudo mv "$LATEST_BACKUP" "$TOMCAT_PATH"
        sudo chown -R tomcat:tomcat "$TOMCAT_PATH" 2>/dev/null || sudo chown -R $(whoami):$(whoami) "$TOMCAT_PATH"
        log_success "Rollback completed successfully"
        health_check
    else
        log_error "No backup found for rollback"
        exit 1
    fi
}

# Function to show deployment status
show_status() {
    echo
    log_info "=== Deployment Status ==="
    echo "Project: $PROJECT_NAME"
    echo "Deployment Path: $TOMCAT_PATH"
    echo "Build Path: $BUILD_PATH"
    echo "Tomcat Status: $(check_tomcat && echo "Running" || echo "Not Running")"
    echo "Application URL: http://localhost:9090/cinema-hub"
    echo
}

# Function to show help
show_help() {
    echo "Usage: $0 [OPTION]"
    echo
    echo "Options:"
    echo "  deploy    Deploy the application (default)"
    echo "  rollback  Rollback to previous version"
    echo "  status    Show deployment status"
    echo "  help      Show this help message"
    echo
    echo "Examples:"
    echo "  $0                    # Deploy application"
    echo "  $0 deploy            # Deploy application"
    echo "  $0 rollback          # Rollback to previous version"
    echo "  $0 status            # Show status"
    echo
}

# Main execution
main() {
    log_info "Starting deployment script for $PROJECT_NAME"
    
    case "${1:-deploy}" in
        "deploy")
            show_status
            check_tomcat
            create_backup
            deploy_app
            cleanup_backups
            if health_check; then
                log_success "Deployment completed successfully!"
                show_status
            else
                log_error "Deployment failed health check"
                read -p "Do you want to rollback? (y/N): " -n 1 -r
                echo
                if [[ $REPLY =~ ^[Yy]$ ]]; then
                    rollback
                fi
                exit 1
            fi
            ;;
        "rollback")
            rollback
            ;;
        "status")
            show_status
            ;;
        "help"|"--help"|"-h")
            show_help
            ;;
        *)
            log_error "Unknown option: $1"
            show_help
            exit 1
            ;;
    esac
}

# Make script executable
chmod +x "$0"

# Run main function
main "$@"