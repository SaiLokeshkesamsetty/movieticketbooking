pipeline {
    agent any
    
    tools {
        nodejs 'NodeJS-18'
    }
    
    environment {
        TOMCAT_PATH = '/opt/tomcat/webapps/cinema-hub'
        BUILD_PATH = './dist'
        APP_NAME = 'Telugu Cinema Hub'
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code from repository...'
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                sh 'npm cache clean --force'
                sh 'npm install'
            }
        }
        
        stage('Lint & Test') {
            parallel {
                stage('Lint') {
                    steps {
                        echo 'Running ESLint...'
                        sh 'npm run lint'
                    }
                }
                stage('Type Check') {
                    steps {
                        echo 'Running TypeScript type check...'
                        sh 'npm run type-check'
                    }
                }
                stage('Test') {
                    steps {
                        echo 'Running tests...'
                        sh 'npm test -- --run --coverage'
                    }
                    post {
                        always {
                            publishTestResults testResultsPattern: 'coverage/*.xml'
                            publishCoverage adapters: [
                                coberturaAdapter('coverage/cobertura-coverage.xml')
                            ], sourceFileResolver: sourceFiles('STORE_LAST_BUILD')
                        }
                    }
                }
            }
        }
        
        stage('Build') {
            steps {
                echo 'Building the application...'
                sh 'npm run build'
            }
            post {
                success {
                    archiveArtifacts artifacts: 'dist/**/*', allowEmptyArchive: false
                }
            }
        }
        
        stage('Security Scan') {
            steps {
                echo 'Running security audit...'
                sh 'npm audit --audit-level=high'
            }
        }
        
        stage('Pre-deployment') {
            steps {
                echo 'Preparing for deployment...'
                script {
                    // Create backup of current deployment
                    sh '''
                        if [ -d "$TOMCAT_PATH" ]; then
                            sudo mv "$TOMCAT_PATH" "${TOMCAT_PATH}-backup-$(date +%Y%m%d-%H%M%S)" || true
                        fi
                    '''
                }
            }
        }
        
        stage('Deploy to Tomcat') {
            steps {
                echo 'Deploying to Tomcat server...'
                script {
                    // Create deployment directory
                    sh 'sudo mkdir -p "$TOMCAT_PATH"'
                    sh 'sudo mkdir -p "$TOMCAT_PATH/WEB-INF"'
                    
                    // Copy build files
                    sh 'sudo cp -r "$BUILD_PATH"/* "$TOMCAT_PATH/"'
                    
                    // Copy web.xml
                    sh 'sudo cp web.xml "$TOMCAT_PATH/WEB-INF/" || true'
                    
                    // Set proper permissions
                    sh 'sudo chown -R tomcat:tomcat "$TOMCAT_PATH"'
                    sh 'sudo chmod -R 755 "$TOMCAT_PATH"'
                }
            }
        }
        
        stage('Health Check') {
            steps {
                echo 'Performing health check...'
                script {
                    // Wait for deployment to be ready
                    sleep(10)
                    
                    // Check if application is accessible
                    def response = sh(
                        script: 'curl -f -s -o /dev/null -w "%{http_code}" http://localhost:9090/cinema-hub/ || echo "000"',
                        returnStdout: true
                    ).trim()
                    
                    if (response == '200') {
                        echo 'Health check passed! Application is running successfully.'
                    } else {
                        error "Health check failed! HTTP response code: ${response}"
                    }
                }
            }
        }
    }
    
    post {
        always {
            echo 'Cleaning up workspace...'
            cleanWs()
        }
        
        success {
            echo 'Pipeline completed successfully!'
            emailext (
                subject: "✅ [${env.APP_NAME}] Deployment Successful - Build #${env.BUILD_NUMBER}",
                body: """
                <h2>Deployment Successful!</h2>
                <p><strong>Project:</strong> ${env.APP_NAME}</p>
                <p><strong>Build Number:</strong> ${env.BUILD_NUMBER}</p>
                <p><strong>Branch:</strong> ${env.BRANCH_NAME}</p>
                <p><strong>Deployed to:</strong> http://localhost:9090/cinema-hub</p>
                <p><strong>Build URL:</strong> ${env.BUILD_URL}</p>
                
                <h3>Changes:</h3>
                <pre>${currentBuild.changeSets.collect { cs -> cs.items.collect { "${it.author}: ${it.msg}" }.join('\n') }.join('\n')}</pre>
                """,
                to: '${DEFAULT_RECIPIENTS}',
                mimeType: 'text/html'
            )
            
            // Slack notification (if configured)
            slackSend(
                channel: '#deployments',
                color: 'good',
                message: "✅ ${env.APP_NAME} deployed successfully! Build #${env.BUILD_NUMBER} - http://localhost:9090/cinema-hub"
            )
        }
        
        failure {
            echo 'Pipeline failed!'
            emailext (
                subject: "❌ [${env.APP_NAME}] Deployment Failed - Build #${env.BUILD_NUMBER}",
                body: """
                <h2>Deployment Failed!</h2>
                <p><strong>Project:</strong> ${env.APP_NAME}</p>
                <p><strong>Build Number:</strong> ${env.BUILD_NUMBER}</p>
                <p><strong>Branch:</strong> ${env.BRANCH_NAME}</p>
                <p><strong>Build URL:</strong> ${env.BUILD_URL}</p>
                <p><strong>Console Output:</strong> ${env.BUILD_URL}console</p>
                
                <p>Please check the build logs for more details.</p>
                """,
                to: '${DEFAULT_RECIPIENTS}',
                mimeType: 'text/html'
            )
            
            // Rollback to previous version
            script {
                echo 'Attempting rollback...'
                sh '''
                    BACKUP_DIR=$(ls -t ${TOMCAT_PATH}-backup-* 2>/dev/null | head -n1)
                    if [ -n "$BACKUP_DIR" ]; then
                        echo "Rolling back to: $BACKUP_DIR"
                        sudo rm -rf "$TOMCAT_PATH" || true
                        sudo mv "$BACKUP_DIR" "$TOMCAT_PATH" || true
                        sudo chown -R tomcat:tomcat "$TOMCAT_PATH"
                        echo "Rollback completed"
                    else
                        echo "No backup found for rollback"
                    fi
                '''
            }
        }
        
        unstable {
            echo 'Pipeline is unstable!'
        }
        
        aborted {
            echo 'Pipeline was aborted!'
        }
    }
}