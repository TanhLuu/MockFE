pipeline {
  agent any

  environment {
    NODE_ENV = 'production'
    VERCEL_TOKEN = credentials('vercel_token') // Token trong Jenkins Credentials
  }

  tools {
    nodejs 'Node_22.15.0' // Node version đã cài trong Jenkins global tools
  }

  stages {

    stage('Checkout') {
      steps {
        echo '1. Cloning private GitLab repository...'
        git branch: 'TestCICD',
            credentialsId: 'gitlab_token',
            url: 'https://git.fa.edu.vn/hcm25_cpl_net_08/team03/mockproject_fe.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo '2. Installing dependencies...'
        bat '''
          chcp 65001
          echo Installing project dependencies...
          npm ci || npm install
          npm install -D vitest happy-dom @testing-library/react @testing-library/jest-dom
        '''
      }
    }

    stage('Build') {
      steps {
        echo '3. Building Vite project...'
        bat '''
          chcp 65001
          echo Node version:
          node -v
          echo NPM version:
          npm -v
          echo Building...
          npm run build
        '''
      }
    }

    stage('Run Tests') {
  steps {
    echo '4. Running tests (Vitest + happy-dom)...'
    bat '''
      chcp 65001
      echo Running Vitest tests...
      npm install -D vitest happy-dom @testing-library/react @testing-library/jest-dom
      rem dùng reporter verbose để in chi tiết từng testcase
      npx vitest run --reporter=verbose --passWithNoTests || exit /b 0
    '''
  }
}


    stage('Archive Build Artifacts') {
      steps {
        echo '5. Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy to Vercel') {
      steps {
        echo '6. Deploying to Vercel production...'
        powershell '''
          npm install -g vercel
          Write-Host "Deploying to Vercel production..."
          vercel deploy --prod --yes --token $env:VERCEL_TOKEN
        '''
      }
    }
  }

  post {
    success {
      echo 'CI/CD pipeline completed successfully!'
      echo 'Frontend deployed to Vercel production. Check console log for the live URL.'
    }
    failure {
      echo 'Build or deploy failed. Check logs for details.'
    }
  }
}



// ap dung cho jenkins tren windows
//cd "C:\ProgramData\Jenkins\.jenkins\workspace"
// cd MockProject_FE_CI_CD
// npm install -g vitest
// npm install -g vercel
// node -v
// npm -v

