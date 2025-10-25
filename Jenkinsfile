pipeline {
  agent any

  options {
    ansiColor('xterm')
  }

  environment {
    NODE_ENV = 'development'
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
        echo 'Step 4: Running tests (Vitest summary only)...'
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
        echo 'Step 5: Archiving built files...'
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
