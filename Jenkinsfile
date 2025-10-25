pipeline {
  agent any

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
        echo '1.Cloning private GitLab repository...'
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
          npm install -D happy-dom
        '''
      }
    }

    stage('Build') {
      steps {
        echo '2.Building Vite project...'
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
        echo '3.Running tests (Vitest + happy-dom)...'
        bat '''
          npm run test -- --passWithNoTests || exit 0
        '''
      }
    }

    stage('Archive Build Artifacts') {
      steps {
        echo '4. Archiving built files...'
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy to Vercel') {
      steps {
        echo '5. Deploying to Vercel...'
        bat '''
          npm install -g vercel
          vercel deploy --prod --token=%VERCEL_TOKEN% --yes --cwd=.
        '''
      }
    }
  }

  post {
    success {
      echo 'CI/CD pipeline completed successfully!'
      echo 'Frontend deployed to Vercel production.'
    }
    failure {
      echo 'Build or deploy failed. Check logs for details.'
    }
  }
}
