# Complete Jenkins Setup Guide for Telugu Cinema Hub

## 🎯 Quick Setup Checklist

### Prerequisites Check
- [ ] Jenkins running on http://localhost:8080 (admin/admin)
- [ ] Tomcat running on http://localhost:9090 (admin/admin)
- [ ] Node.js installed on system
- [ ] Git repository accessible

### Step-by-Step Setup

#### 1. Access Jenkins
```
URL: http://localhost:8080
Username: admin
Password: admin
```

#### 2. Install Required Plugins
Go to **Manage Jenkins → Manage Plugins → Available**

**Required Plugins:**
- [x] NodeJS Plugin
- [x] Git Plugin
- [x] Pipeline Plugin
- [x] Email Extension Plugin
- [x] Build Timeout Plugin
- [x] Timestamper Plugin

**Installation:**
1. Search for each plugin
2. Check the checkbox
3. Click "Install without restart"
4. Wait for installation to complete

#### 3. Configure Global Tools
Go to **Manage Jenkins → Global Tool Configuration**

**NodeJS Configuration:**
1. Scroll to "NodeJS" section
2. Click "Add NodeJS"
3. Fill details:
   - Name: `NodeJS-18`
   - Version: `NodeJS 18.20.2` (or latest 18.x)
   - Check "Install automatically"
4. Click "Save"

#### 4. Create Pipeline Job
1. **Jenkins Dashboard → New Item**
2. **Job Configuration:**
   - Item name: `Telugu-Cinema-Hub-Pipeline`
   - Type: Select "Pipeline"
   - Click "OK"

3. **Configure Pipeline:**
   - **General Tab:**
     - Description: `Telugu Cinema Hub React App Deployment`
     - Check "GitHub project" (if using GitHub)
     - Project URL: `your-github-repo-url`

   - **Build Triggers:**
     - Check "Poll SCM"
     - Schedule: `H/5 * * * *` (every 5 minutes)

   - **Pipeline Configuration:**
     - Definition: `Pipeline script from SCM`
     - SCM: `Git`
     - Repository URL: `your-git-repo-url`
     - Branch Specifier: `*/main` (or `*/master`)
     - Script Path: `Jenkinsfile`

4. Click **Save**

#### 5. Test Jenkins Job
1. Go to your pipeline job
2. Click **"Build Now"**
3. Check **"Console Output"** to monitor progress
4. First build might take longer (downloading dependencies)

## 🔧 Tomcat Preparation

#### 1. Access Tomcat Manager
```
URL: http://localhost:9090/manager/html
Username: admin
Password: admin
```

#### 2. Create Deployment Directory

**Windows:**
```cmd
mkdir C:\apache-tomcat\webapps\cinema-hub
mkdir C:\apache-tomcat\webapps\cinema-hub\WEB-INF
```

**Linux/Mac:**
```bash
sudo mkdir -p /opt/tomcat/webapps/cinema-hub/WEB-INF
sudo chown -R tomcat:tomcat /opt/tomcat/webapps/cinema-hub
sudo chmod -R 755 /opt/tomcat/webapps/cinema-hub
```

#### 3. Manual Deployment Test (Before Jenkins)

1. **Build your React app:**
```bash
cd your-project-directory
npm install
npm run build
```

2. **Deploy manually:**

**Windows:**
```cmd
xcopy /E /I dist\* C:\apache-tomcat\webapps\cinema-hub\
copy web.xml C:\apache-tomcat\webapps\cinema-hub\WEB-INF\
```

**Linux/Mac:**
```bash
sudo cp -r dist/* /opt/tomcat/webapps/cinema-hub/
sudo cp web.xml /opt/tomcat/webapps/cinema-hub/WEB-INF/
```

3. **Test access:** http://localhost:9090/cinema-hub

## 🚀 Jenkins Pipeline Execution

#### Automatic Pipeline Flow:
1. **Code Push** → Git repository
2. **Jenkins detects change** (every 5 minutes)
3. **Pipeline stages execute:**
   - ✅ Checkout code
   - ✅ Install dependencies (`npm install`)
   - ✅ Run lint & tests
   - ✅ Build application (`npm run build`)
   - ✅ Deploy to Tomcat
   - ✅ Health check

#### Manual Pipeline Trigger:
1. Go to **Jenkins Dashboard**
2. Click on **"Telugu-Cinema-Hub-Pipeline"**
3. Click **"Build Now"**
4. Monitor progress in **"Console Output"**

## 🔍 Monitoring & Verification

#### Check Build Status:
```bash
# Jenkins API (check last build)
curl http://localhost:8080/job/Telugu-Cinema-Hub-Pipeline/lastBuild/api/json

# Application health check
curl http://localhost:9090/cinema-hub/
```

#### Log Locations:
- **Jenkins logs:** Jenkins Console Output
- **Tomcat logs:** `logs/catalina.out`
- **Application access:** http://localhost:9090/cinema-hub

## ⚠️ Common Issues & Solutions

#### Issue 1: Plugin Installation Failed
**Solution:** 
- Restart Jenkins: Go to **Manage Jenkins → Restart Safely**
- Try installing plugins one by one

#### Issue 2: NodeJS not found in pipeline
**Solution:** 
- Verify NodeJS configuration in **Global Tool Configuration**
- Ensure name matches exactly: `NodeJS-18`

#### Issue 3: Permission denied on Tomcat
**Solution:**
```bash
# Linux/Mac
sudo chown -R tomcat:tomcat /opt/tomcat/webapps/cinema-hub
sudo chmod -R 755 /opt/tomcat/webapps/cinema-hub

# Windows - Run as Administrator
icacls C:\apache-tomcat\webapps\cinema-hub /grant Everyone:F /T
```

#### Issue 4: 404 Error on React routes
**Solution:** 
- Ensure `web.xml` is properly copied to `WEB-INF/` directory
- Check Tomcat logs for errors

#### Issue 5: Build fails with npm errors
**Solution:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📧 Email Notifications (Optional)

#### Configure Email in Jenkins:
1. **Manage Jenkins → Configure System**
2. **Extended E-mail Notification:**
   - SMTP server: `smtp.gmail.com`
   - SMTP port: `587`
   - Use TLS: ✅
   - Username: your-email@gmail.com
   - Password: your-app-password

3. **Test email configuration**

## 📊 Success Metrics

After successful setup, you should see:
- ✅ Jenkins pipeline runs without errors
- ✅ Application accessible at http://localhost:9090/cinema-hub
- ✅ React routing works properly (no 404s)
- ✅ Build artifacts generated in Jenkins
- ✅ Email notifications (if configured)

## 🎉 Final Access Points

- **Jenkins Dashboard:** http://localhost:8080
- **Tomcat Manager:** http://localhost:9090/manager/html
- **Your Application:** http://localhost:9090/cinema-hub
- **Pipeline Job:** http://localhost:8080/job/Telugu-Cinema-Hub-Pipeline/

---

**Need help?** Check the console logs and ensure all credentials are correct (admin/admin for both Jenkins and Tomcat).