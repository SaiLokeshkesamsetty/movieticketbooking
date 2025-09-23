# 🚀 Local Development Setup with VS Code

Complete guide to set up Telugu Cinema Hub locally with VS Code and Docker Compose.

## 📋 Prerequisites

### 1. Install Required Software

**Windows:**
```bash
# Install these in order:
1. Git for Windows: https://git-scm.com/download/win
2. Docker Desktop: https://docker.com/products/docker-desktop
3. Node.js 18+: https://nodejs.org/en/download
4. VS Code: https://code.visualstudio.com/download
```

**macOS:**
```bash
# Using Homebrew (install Homebrew first if needed)
brew install git node@18
brew install --cask docker visual-studio-code

# Or download manually:
# Docker Desktop: https://docker.com/products/docker-desktop
# VS Code: https://code.visualstudio.com/download
```

**Ubuntu/Linux:**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Git
sudo apt install git -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo apt install docker-compose-plugin -y

# Install VS Code
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/
sudo sh -c 'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list'
sudo apt update
sudo apt install code -y

# Logout and login to apply docker group changes
```

### 2. Verify Installations

```bash
# Check versions
git --version
node --version
npm --version
docker --version
docker-compose --version
code --version
```

## 🏗️ Project Setup

### 1. Clone and Setup Project

```bash
# Clone your repository
git clone https://github.com/yourusername/telugu-cinema-hub.git
cd telugu-cinema-hub

# Open in VS Code
code .
```

### 2. Install VS Code Extensions

When you open the project in VS Code, it will automatically suggest installing recommended extensions. Click "Install All" or install manually:

- **TypeScript and JavaScript Language Features**
- **Tailwind CSS IntelliSense**
- **Prettier - Code formatter**
- **ESLint**
- **Docker**
- **Auto Rename Tag**
- **Path Intellisense**

### 3. Install Dependencies

```bash
# Install Node.js dependencies
npm install

# Make deployment script executable (Linux/macOS)
chmod +x deploy.sh
```

## 🐳 Docker Compose Development

### Option 1: Development with Hot Reload (Recommended)

```bash
# Start development environment with hot reload
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f dev-server

# Access application: http://localhost:3000
```

### Option 2: Production-like Environment

```bash
# Build and start production-like containers
docker-compose up -d

# Access application: http://localhost:3000
```

### Option 3: Mixed Development (Local + Docker Services)

```bash
# Start only database and redis
docker-compose -f docker-compose.dev.yml up -d postgres-dev redis-dev

# Run app locally
npm run dev

# Access application: http://localhost:5173 (Vite dev server)
```

## 🛠️ VS Code Integration

### 1. Use Built-in Tasks

**Ctrl+Shift+P** → **Tasks: Run Task** → Select:

- **npm: install** - Install dependencies
- **npm: dev** - Start development server
- **Docker: Build** - Build Docker image
- **Docker Compose: Up** - Start containers
- **Docker Compose: Down** - Stop containers
- **Docker Compose: Logs** - View container logs

### 2. Debug Configuration

**F5** or **Run and Debug** panel:

- **Launch Chrome** - Debug in browser
- **Attach to Docker** - Debug containerized app

### 3. Integrated Terminal Commands

```bash
# Open integrated terminal (Ctrl+`)

# Quick commands for development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm run lint                   # Run ESLint
docker-compose up -d           # Start containers
docker-compose logs -f         # View logs
docker-compose down            # Stop containers
```

## 📁 VS Code Workspace Organization

```
telugu-cinema-hub/
├── .vscode/                   # VS Code configuration
│   ├── settings.json          # Editor settings
│   ├── launch.json            # Debug configuration
│   ├── tasks.json             # Build tasks
│   └── extensions.json        # Recommended extensions
├── src/                       # Source code
├── docker-compose.yml         # Production containers
├── docker-compose.dev.yml     # Development containers
├── Dockerfile                 # Production image
├── Dockerfile.dev             # Development image
└── LOCAL_SETUP.md            # This file
```

## 🔧 Development Workflow

### 1. Daily Development

```bash
# Start your day
docker-compose -f docker-compose.dev.yml up -d

# Make changes in VS Code
# Changes auto-reload in browser

# View logs if needed
docker-compose -f docker-compose.dev.yml logs -f dev-server

# End of day
docker-compose -f docker-compose.dev.yml down
```

### 2. Testing Changes

```bash
# Run linting
npm run lint

# Build for production
npm run build

# Test Docker build
docker build -t telugu-cinema-hub-test .

# Test production container
docker run -d -p 8080:80 --name test-app telugu-cinema-hub-test
curl http://localhost:8080
docker stop test-app && docker rm test-app
```

### 3. Database Development

```bash
# Connect to development database
docker exec -it postgres-dev psql -U cinema_user -d cinema_hub_dev

# Connect to Redis
docker exec -it redis-dev redis-cli

# Backup development data
docker exec postgres-dev pg_dump -U cinema_user cinema_hub_dev > backup.sql
```

## 🎯 VS Code Keyboard Shortcuts

### Essential Shortcuts

- **Ctrl+`** - Toggle integrated terminal
- **Ctrl+Shift+P** - Command palette
- **Ctrl+Shift+E** - Explorer panel
- **Ctrl+Shift+F** - Search across files
- **Ctrl+Shift+D** - Debug panel
- **F5** - Start debugging
- **Ctrl+F5** - Run without debugging
- **Ctrl+Shift+\`** - New terminal
- **Ctrl+Shift+V** - Preview Markdown

### Docker-specific

- **Ctrl+Shift+P** → "Docker" - All Docker commands
- **Ctrl+Shift+P** → "Tasks: Run Task" - Run Docker Compose tasks

## 🐛 Debugging

### 1. Browser Debugging

```bash
# Start development server
npm run dev

# In VS Code: F5 → "Launch Chrome"
# Set breakpoints in TypeScript/JavaScript files
```

### 2. Container Debugging

```bash
# Start with debug mode
docker-compose -f docker-compose.dev.yml up -d

# Attach debugger: F5 → "Attach to Docker"
```

### 3. Log Debugging

```bash
# View specific service logs
docker-compose -f docker-compose.dev.yml logs -f dev-server
docker-compose -f docker-compose.dev.yml logs -f postgres-dev
docker-compose -f docker-compose.dev.yml logs -f redis-dev

# View all logs
docker-compose -f docker-compose.dev.yml logs -f
```

## 🚨 Troubleshooting

### Common Issues

**1. Port Already in Use:**
```bash
# Check what's using port 3000
sudo lsof -i :3000  # Linux/macOS
netstat -ano | findstr :3000  # Windows

# Kill process or use different port
docker-compose -f docker-compose.dev.yml down
```

**2. Permission Errors (Linux):**
```bash
# Add user to docker group
sudo usermod -aG docker $USER
# Logout and login again

# Fix file permissions
sudo chown -R $USER:$USER .
```

**3. VS Code Extensions Not Working:**
```bash
# Reload VS Code window
Ctrl+Shift+P → "Developer: Reload Window"

# Install extensions manually
Ctrl+Shift+X → Search for extension name
```

**4. Hot Reload Not Working:**
```bash
# Check if CHOKIDAR_USEPOLLING is set in docker-compose.dev.yml
# Restart dev container
docker-compose -f docker-compose.dev.yml restart dev-server
```

**5. Docker Build Fails:**
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose -f docker-compose.dev.yml build --no-cache
```

## 📊 Monitoring and Logs

### VS Code Extensions for Monitoring

- **Docker Extension** - Manage containers from VS Code
- **GitLens** - Git integration and history
- **Thunder Client** - API testing (if you add APIs)

### Log Management

```bash
# Tail logs in VS Code terminal
docker-compose -f docker-compose.dev.yml logs -f --tail=100

# Save logs to file
docker-compose -f docker-compose.dev.yml logs > app-logs.txt
```

## 🚀 Production Deployment from VS Code

```bash
# Build for production
npm run build

# Test production build locally
docker-compose -f docker-compose.prod.yml up -d

# Deploy using script
./deploy.sh latest production

# Or use VS Code task
Ctrl+Shift+P → "Tasks: Run Task" → "Docker Compose: Up"
```

## 💡 Pro Tips

1. **Use VS Code workspaces** for multiple projects
2. **Set up Git integration** for version control
3. **Use VS Code snippets** for common code patterns
4. **Install Docker Desktop extension** for GUI management
5. **Use integrated terminal tabs** for different services
6. **Set up automatic formatting** on save
7. **Use Live Share extension** for pair programming

---

**You're all set!** Your Telugu Cinema Hub is now ready for local development with VS Code and Docker Compose. Start with `docker-compose -f docker-compose.dev.yml up -d` and open http://localhost:3000 in your browser.