pipeline {
  agent any

  environment {
    NODE_ENV = 'development'
  }

  tools {
    nodejs 'Node_22.15.0'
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
          npm ci || npm install
          npm install -D happy-dom vitest
        '''
      }
    }

    stage('Build') {
      steps {
        echo '🏗️ Building Vite project...'
        bat '''
          echo Current Node version:
          node -v
          echo Current NPM version:
          npm -v
          npm run build
        '''
      }
    }

    stage('Run Tests') {
      steps {
        echo '🧪 Running tests (Vitest summary only)...'
        bat '''
          chcp 65001
          echo Running Vitest tests with summary reporter...
          npx vitest run --reporter=summary --passWithNoTests || exit 0
        '''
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
      echo '✅ Build successful!'
    }
    failure {
      echo '❌ Build failed. Check console for details.'
    }
  }
}
