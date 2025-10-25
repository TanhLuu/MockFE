pipeline {
  agent any

  environment {
    NODE_ENV = 'production'
  }

  tools {
    nodejs 'Node_22'
  }

  stages {
    stage('Checkout') {
      steps {
        echo '🔄 Cloning private GitLab repository...'
        git branch: 'TestCICD',
            credentialsId: 'gitlab_token',
            url: 'https://git.fa.edu.vn/hcm25_cpl_net_08/team03/mockproject_fe.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo '📦 Installing dependencies...'
        bat '''
          npm ci
          npm install typescript --save-dev
          npx tsc --version
        '''
      }
    }

    stage('Build') {
      steps {
        echo '🏗️ Building Vite project...'
        bat '''
          node node_modules/typescript/bin/tsc -b
          npx vite build
        '''
      }
    }

    stage('Run Tests') {
      steps {
        echo '🧪 Running Vitest with coverage...'
        bat 'npm run test -- --coverage'
      }
    }

    stage('Publish Coverage Report') {
      steps {
        echo '📊 Publishing test coverage report...'
        publishHTML(target: [
          allowMissing: true,
          alwaysLinkToLastBuild: true,
          keepAll: true,
          reportDir: 'coverage',
          reportFiles: 'index.html',
          reportName: 'Vitest Coverage'
        ])
      }
    }

    stage('Archive Build Artifacts') {
      steps {
        echo '📁 Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }
  }

  post {
    success {
      echo '✅ Build & Test passed successfully!'
    }
    failure {
      echo '❌ Build failed. Check console output for details.'
    }
  }
}
