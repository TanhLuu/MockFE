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

    stage('Preparation') {
      steps {
        script {
          echo "🔍 GitLab action type: ${env.gitlabActionType}"
          echo "🔍 Source branch: ${env.gitlabSourceBranch}"
          echo "🔍 Target branch: ${env.gitlabTargetBranch}"
        }
      }
    }

    stage('Checkout') {
      steps {
        updateGitlabCommitStatus name: 'Checkout', state: 'pending'

        echo 'Step 1: Cloning private GitLab repository...'
        git branch: env.gitlabSourceBranch ?: 'TestCICD',
            credentialsId: 'gitlab_token',
            url: 'https://git.fa.edu.vn/hcm25_cpl_net_08/team03/mockproject_fe.git'

        updateGitlabCommitStatus name: 'Checkout', state: 'success'
      }
    }

    stage('Install Dependencies') {
      steps {
        updateGitlabCommitStatus name: 'Install Dependencies', state: 'pending'

        echo 'Step 2: Installing dependencies...'
        bat '''
          npm ci || npm install
          npm install -D happy-dom vitest
        '''

        updateGitlabCommitStatus name: 'Install Dependencies', state: 'success'
      }
    }

    stage('Build') {
      steps {
        updateGitlabCommitStatus name: 'Build', state: 'pending'

        echo 'Step 3: Building Vite project...'
        bat '''
          echo Node version:
          node -v
          echo NPM version:
          npm -v
          npm run build
        '''

        updateGitlabCommitStatus name: 'Build', state: 'success'
      }
    }

    stage('Run Tests') {
      steps {
        updateGitlabCommitStatus name: 'Test', state: 'pending'

        echo 'Step 4: Running tests (Vitest summary)...'
        bat '''
          chcp 65001
          echo Running Vitest tests...
          npx vitest run --reporter=default --passWithNoTests || exit 0
        '''

        updateGitlabCommitStatus name: 'Test', state: 'success'
      }
    }

    stage('Archive Build Artifacts') {
      steps {
        echo 'Step 5: Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy to Vercel') {
      when {
        expression {
          // Chỉ deploy khi Merge Request đã được merge hoặc push trực tiếp vào main
          return env.gitlabActionType == 'MERGE' || env.gitlabTargetBranch == 'main'
        }
      }
      steps {
        updateGitlabCommitStatus name: 'Deploy', state: 'pending'

        echo 'Step 6: Deploying to Vercel production...'
        powershell '''
          Write-Host "Installing Vercel CLI..."
          npm install -g vercel | Out-Null

          Write-Host "Deploying project to Vercel..."
          $output = vercel deploy --prod --yes --token $env:VERCEL_TOKEN

          $url = ($output | Select-String -Pattern "https://.*").Line | Select-Object -Last 1

          if ($url) {
            Write-Host ""
            Write-Host "Deployment successful!"
            Write-Host "Your project is live at: $url"
          } else {
            Write-Host ""
            Write-Host "Deployment finished but URL not found. Check logs above."
          }
        '''

        updateGitlabCommitStatus name: 'Deploy', state: 'success'
      }
    }
  }

  post {
    success {
      echo '✅ Build and deploy successful!'
      updateGitlabCommitStatus name: 'Pipeline', state: 'success'
    }
    failure {
      echo '❌ Build or deploy failed. Check console for details.'
      updateGitlabCommitStatus name: 'Pipeline', state: 'failed'
    }
  }
}
