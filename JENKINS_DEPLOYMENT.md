# Jenkins & Tomcat Deployment Guide

## Prerequisites

- Jenkins running on port 8080
- Tomcat running on port 9090
- Git repository access
- Node.js plugin installed in Jenkins
- Docker plugin installed in Jenkins (optional)

## Part 1: Jenkins Setup

### Step 1: Install Required Jenkins Plugins

1. Go to Jenkins Dashboard → Manage Jenkins → Manage Plugins
2. Install these plugins:
   - **NodeJS Plugin**
   - **Git Plugin** 
   - **Pipeline Plugin**
   - **Publish Over SSH** (for Tomcat deployment)
   - **Docker Plugin** (if using Docker)

### Step 2: Configure NodeJS in Jenkins

1. Go to Manage Jenkins → Global Tool Configuration
2. Add NodeJS installation:
   - Name: `NodeJS-18`
   - Version: `NodeJS 18.x.x`
   - Check "Install automatically"

### Step 3: Configure SSH for Tomcat Server

1. Go to Manage Jenkins → Configure System
2. Find "Publish over SSH" section
3. Add SSH Server:
   - Name: `TomcatServer`
   - Hostname: `localhost` (or your Tomcat server IP)
   - Username: Your server username
   - Password/Key: Your server credentials
   - Remote Directory: `/opt/tomcat/webapps/` (or your Tomcat webapps path)

## Part 2: Create Jenkins Pipeline Job

### Step 1: Create New Pipeline Job

1. Jenkins Dashboard → New Item
2. Enter name: `Telugu-Cinema-Hub-Pipeline`
3. Select "Pipeline" → OK

### Step 2: Configure Pipeline

**General Settings:**
- Check "GitHub project" and add your repo URL
- Check "Poll SCM" with schedule: `H/5 * * * *` (every 5 minutes)

**Pipeline Script:**
Copy the Jenkinsfile content (see below)

## Part 3: Tomcat Configuration

### Step 1: Prepare Tomcat for React App

1. **Create webapp directory:**
```bash
sudo mkdir -p /opt/tomcat/webapps/cinema-hub
```

2. **Set permissions:**
```bash
sudo chown -R tomcat:tomcat /opt/tomcat/webapps/cinema-hub
sudo chmod -R 755 /opt/tomcat/webapps/cinema-hub
```

### Step 2: Configure Tomcat for SPA Routing

1. **Create web.xml for React SPA:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<web-app xmlns="http://java.sun.com/xml/ns/javaee"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://java.sun.com/xml/ns/javaee
         http://java.sun.com/xml/ns/javaee/web-app_3_0.xsd"
         version="3.0">
    
    <display-name>Telugu Cinema Hub</display-name>
    
    <!-- Handle React Router -->
    <error-page>
        <error-code>404</error-code>
        <location>/index.html</location>
    </error-page>
    
    <!-- Security headers -->
    <filter>
        <filter-name>SecurityHeadersFilter</filter-name>
        <filter-class>org.apache.catalina.filters.HttpHeaderSecurityFilter</filter-class>
        <init-param>
            <param-name>antiClickJackingOption</param-name>
            <param-value>SAMEORIGIN</param-value>
        </init-param>
    </filter>
    <filter-mapping>
        <filter-name>SecurityHeadersFilter</filter-name>
        <url-pattern>/*</url-pattern>
    </filter-mapping>
</web-app>
```

## Part 4: Deployment Scripts

### Deployment Script for Tomcat
```bash
#!/bin/bash

# deployment-script.sh
TOMCAT_PATH="/opt/tomcat/webapps/cinema-hub"
BUILD_PATH="./dist"

echo "Starting deployment to Tomcat..."

# Stop Tomcat (optional)
# sudo systemctl stop tomcat

# Backup current deployment
if [ -d "$TOMCAT_PATH" ]; then
    sudo mv "$TOMCAT_PATH" "${TOMCAT_PATH}-backup-$(date +%Y%m%d-%H%M%S)"
fi

# Create new deployment directory
sudo mkdir -p "$TOMCAT_PATH"

# Copy build files
sudo cp -r "$BUILD_PATH"/* "$TOMCAT_PATH/"

# Copy web.xml
sudo cp web.xml "$TOMCAT_PATH/WEB-INF/"

# Set permissions
sudo chown -R tomcat:tomcat "$TOMCAT_PATH"
sudo chmod -R 755 "$TOMCAT_PATH"

# Start Tomcat (optional)
# sudo systemctl start tomcat

echo "Deployment completed successfully!"
echo "App available at: http://localhost:9090/cinema-hub"
```

## Part 5: Pipeline Execution Steps

### Manual Deployment Steps:

1. **Build the project:**
```bash
npm install
npm run build
```

2. **Deploy to Tomcat:**
```bash
chmod +x deployment-script.sh
./deployment-script.sh
```

3. **Verify deployment:**
- Access: `http://localhost:9090/cinema-hub`

### Automated Pipeline Workflow:

1. **Trigger:** Push to repository
2. **Jenkins detects change** (polling or webhook)
3. **Pipeline executes:**
   - Checkout code
   - Install dependencies
   - Run tests
   - Build application
   - Deploy to Tomcat
   - Health check

## Part 6: Monitoring & Maintenance

### Health Check Endpoint
Add to your React app (optional):
```javascript
// src/health.js
export const healthCheck = {
  status: 'healthy',
  timestamp: new Date().toISOString(),
  version: process.env.REACT_APP_VERSION || '1.0.0'
};
```

### Monitoring Commands:
```bash
# Check Tomcat logs
tail -f /opt/tomcat/logs/catalina.out

# Check deployment status
curl http://localhost:9090/cinema-hub

# Check Jenkins build status
curl http://localhost:8080/job/Telugu-Cinema-Hub-Pipeline/lastBuild/api/json
```

## Troubleshooting

### Common Issues:

1. **Permission denied:**
```bash
sudo chown -R tomcat:tomcat /opt/tomcat/webapps/cinema-hub
```

2. **Port conflicts:**
- Jenkins: 8080
- Tomcat: 9090
- Your app: Different port if needed

3. **Build failures:**
- Check Node.js version in Jenkins
- Verify dependencies in package.json

4. **404 errors in React routing:**
- Ensure web.xml is properly configured
- Check Tomcat URL rewriting rules

### Log Locations:
- Jenkins: `/var/log/jenkins/jenkins.log`
- Tomcat: `/opt/tomcat/logs/catalina.out`
- Build logs: Jenkins job console output

## Security Considerations

1. **Use HTTPS in production**
2. **Configure proper firewall rules**
3. **Regular security updates**
4. **Secure Jenkins credentials**
5. **Limit SSH access**

## Next Steps

After successful deployment:
1. Set up monitoring (Prometheus/Grafana)
2. Configure backup strategy
3. Implement blue-green deployments
4. Set up SSL certificates
5. Configure domain name

Access your deployed application at: `http://localhost:9090/cinema-hub`