pipeline {
  agent any

  options {
    ansiColor('xterm')
  }

  environment {
    NODE_ENV = 'production'
    VERCEL_TOKEN = credentials('vercel_token')
  }

  tools {
    nodejs 'Node_22.15.0'
  }

  stages {

    stage('Checkout') {
      steps {
        echo '🔄 Step 1: Cloning private GitLab repository...'
        git branch: 'TestCICD',
            credentialsId: 'gitlab_token',
            url: 'https://git.fa.edu.vn/hcm25_cpl_net_08/team03/mockproject_fe.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo '📦 Step 2: Installing dependencies...'
        bat '''
          npm ci || npm install
          npm install -D happy-dom vitest
        '''
      }
    }

    stage('Build') {
      steps {
        echo '🏗️ Step 3: Building Vite project...'
        bat '''
          echo Node version:
          node -v
          echo NPM version:
          npm -v
          npm run build
        '''
      }
    }

    stage('Run Tests') {
      steps {
        echo '🧪 Step 4: Running Vitest (summary only)...'
        bat '''
          chcp 65001
          echo Running Vitest tests...
          npx vitest run --reporter=default --passWithNoTests ^
            | findstr /R /C:"^ Test Files" /C:"^      Tests" /C:"^   Start" /C:"^   Duration"
        '''
      }
    }

    stage('Archive Build Artifacts') {
      steps {
        echo '📁 Step 5: Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy to Vercel') {
      steps {
        echo '🚀 Step 6: Deploying to Vercel...'
        powershell '''
          npm install -g vercel
          Write-Host "Starting deployment to Vercel production..."
          $url = vercel deploy --prod --yes --cwd=. --token $env:VERCEL_TOKEN
          if ($LASTEXITCODE -eq 0) {
            Write-Host "`n✅ Deployment successful!"
            Write-Host "🌐 Live URL: $url`n"
          } else {
            Write-Host "`n❌ Deployment failed. Check logs for details.`n"
            exit 1
          }
        '''
      }
    }
  }

  post {
    success {
      echo '✅ CI/CD pipeline completed successfully!'
    }
    failure {
      echo '❌ Build or deploy failed. Check console for details.'
    }
  }
}
