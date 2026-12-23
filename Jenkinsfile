pipeline {
agent { docker { image 'node:20' } }

    triggers {
        pollSCM('H/1 * * * *')
    }

    environment {
        IMAGE = 'faryadworks/myapp'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'ls -la'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER .'
                sh 'docker images $IMAGE'
            }
        }
    }

    post {
        success {
            echo 'BUILD SUCCESS'
        }
        failure {
            echo 'BUILD FAILED'
        }
    }
}
