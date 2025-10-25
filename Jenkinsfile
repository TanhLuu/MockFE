pipeline {
  agent any

  environment {
    NODE_ENV = 'production'
  }

  tools {
    nodejs 'Node_20' // Bạn nên tạo NodeJS tool trong Jenkins (Manage Jenkins → Tools)
  }

  stages {
    stage('Checkout') {
      steps {
        echo '🔄 Cloning private GitLab repository...'
        git branch: 'TestCICD',
            credentialsId: 'gitlab_token', // ID của token bạn sẽ thêm vào Jenkins Credentials
            url: 'https://git.fa.edu.vn/hcm25_cpl_net_08/team03/mockproject_fe.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo '📦 Installing dependencies...'
        sh 'npm ci'
      }
    }

    stage('Build') {
      steps {
        echo '🏗️ Building Vite project...'
        sh 'npm run build'
      }
    }

    stage('Run Tests') {
      steps {
        echo '🧪 Running Vitest with coverage...'
        sh 'npm run test -- --coverage'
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
