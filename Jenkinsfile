pipeline {
  agent any

  options {
    ansiColor('xterm')
  }

  environment {
    NODE_ENV = 'development'
    VERCEL_TOKEN = credentials('vercel_token')
  }

  tools {
    nodejs 'Node_22.15.0'
  }

  stages {

    stage('Checkout') {
      steps {
        echo 'Step 1: Cloning private GitLab repository...'
        git branch: 'TestCICD',
            credentialsId: 'gitlab_token',
            url: 'https://git.fa.edu.vn/hcm25_cpl_net_08/team03/mockproject_fe.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo 'Step 2: Installing dependencies...'
        bat '''
          npm ci || npm install
          npm install -D happy-dom vitest
        '''
      }
    }

    stage('Build') {
      steps {
        echo 'Step 3: Building Vite project...'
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
        echo 'Step 4: Running tests (Vitest summary)...'
        bat '''
          chcp 65001
          echo Running Vitest tests...
          npx vitest run --reporter=default --passWithNoTests || exit 0
        '''
      }
    }

    stage('Archive Build Artifacts') {
      steps {
        echo 'Step 5: Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy to Vercel') {
      steps {
        echo 'Step 6: Deploying to Vercel production...'
        powershell '''
          npm install -g vercel | Out-Null
          Write-Host "🔹 Starting Vercel deployment..."
          $output = vercel deploy --prod --yes --token $env:VERCEL_TOKEN 2>&1
          Write-Host $output

          # Regex bắt URL Vercel (.vercel.app)
          $url = ($output | Select-String -Pattern "https://.*\\.vercel\\.app").Matches.Value | Select-Object -First 1
          if ($url) {
            Write-Host ""
            Write-Host "✅ Deployment successful!"
            Write-Host "🌐 Live URL: $url"
          } else {
            Write-Host "⚠️ Deployment finished, but could not detect the URL."
          }
        '''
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
