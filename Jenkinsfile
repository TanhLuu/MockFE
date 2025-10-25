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
          npm install -g vercel
          npm ci || npm install
          npm install -D happy-dom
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
        echo '🧪 Running tests (Vitest + happy-dom)...'
        bat '''
          npm run test -- --passWithNoTests || exit 0
        '''
      }
    }

    stage('Archive Build Artifacts') {
      steps {
        echo '📁 Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy to Vercel') {
      steps {
        echo '🚀 Deploying to Vercel...'
        withCredentials([string(credentialsId: 'vercel_token', variable: 'VERCEL_TOKEN')]) {
          bat '''
            vercel deploy --prebuilt --prod --yes --token %VERCEL_TOKEN%
          '''
        }
      }
    }
  }

  post {
    success {
      echo '✅ Build and deploy successful!'
    }
    failure {
      echo '❌ Build or deploy failed. Check console for details.'
    }
  }
}
