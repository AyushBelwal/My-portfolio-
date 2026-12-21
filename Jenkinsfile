pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        APP_IMAGE = 'portfolio-app:local'
        DOCKERHUB_REPO = 'ayushdev277/portfolioapp'
        NODE_IMAGE = 'node:22-bookworm-slim'
        SONAR_SERVER = 'SonarQube'
        SONAR_SCANNER = 'SonarScanner'
        EC2_HOST = '15.252.238.196'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Environment validation') {
            steps {
                sh 'docker --version'
                sh 'docker compose version'
                sh 'docker info --format "Docker engine: {{.OSType}}/{{.Architecture}}"'
                sh 'docker run --rm "$NODE_IMAGE" node --version'
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$WORKSPACE:/app" -w /app "$NODE_IMAGE" npm ci'
            }
        }

        stage('Code quality - ESLint') {
            steps {
                sh 'docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$WORKSPACE:/app" -w /app "$NODE_IMAGE" npm run lint'
            }
        }

        stage('Automated tests and coverage') {
            steps {
                sh 'docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$WORKSPACE:/app" -w /app "$NODE_IMAGE" npm run test:coverage'
                sh 'test -s coverage/lcov.info'
                archiveArtifacts artifacts: 'coverage/lcov.info', fingerprint: true
            }
        }

        stage('SonarQube analysis') {
            steps {
                script {
                    def scannerHome = tool name: env.SONAR_SCANNER, type: 'hudson.plugins.sonar.SonarRunnerInstallation'
                    withSonarQubeEnv(env.SONAR_SERVER) {
                        sh "${scannerHome}/bin/sonar-scanner"
                    }
                }
            }
        }

        stage('SonarQube Quality Gate') {
            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Trivy dependency and filesystem scan') {
            steps {
                sh 'docker run --rm -v "$WORKSPACE:/src:ro" -v trivy-cache:/root/.cache/ aquasec/trivy:latest fs --scanners vuln,misconfig,secret --severity CRITICAL --exit-code 1 /src'
            }
        }

        stage('Build Next.js application') {
            steps {
                sh 'docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$WORKSPACE:/app" -w /app "$NODE_IMAGE" npm run build'
            }
        }

        stage('Build Docker image') {
            steps {
                sh 'docker compose build app'
            }
        }

        stage('Trivy Docker image scan') {
            steps {
                sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v trivy-cache:/root/.cache/ aquasec/trivy:latest image --scanners vuln --severity CRITICAL --exit-code 1 "$APP_IMAGE"'
            }
        }

        stage('Push image to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKERHUB_USER', passwordVariable: 'DOCKERHUB_TOKEN')]) {
                    sh '''
                        set +x
                        DOCKER_CONFIG="$(mktemp -d)"
                        export DOCKER_CONFIG
                        trap 'rm -rf "$DOCKER_CONFIG"' EXIT
                        printf '%s' "$DOCKERHUB_TOKEN" | docker login --username "$DOCKERHUB_USER" --password-stdin
                        docker tag "$APP_IMAGE" "$DOCKERHUB_REPO:build-$BUILD_NUMBER"
                        docker push "$DOCKERHUB_REPO:build-$BUILD_NUMBER"
                    '''
                }
            }
        }

        stage('Approve EC2 deployment') {
            steps {
                timeout(time: 30, unit: 'MINUTES') {
                    input message: "Deploy image ${DOCKERHUB_REPO}:build-${BUILD_NUMBER} to EC2 (${EC2_HOST})?", ok: 'Deploy to EC2'
                }
            }
        }

        stage('Deploy approved image to EC2') {
            steps {
                withCredentials([sshUserPrivateKey(credentialsId: 'ec2-deploy-key', keyFileVariable: 'EC2_KEY', usernameVariable: 'EC2_USER')]) {
                    sh '''
                        set -eu
                        ssh -i "$EC2_KEY" -o StrictHostKeyChecking=accept-new "$EC2_USER@$EC2_HOST" \
                          "sudo env IMAGE_TAG=build-$BUILD_NUMBER docker compose -f /home/ubuntu/My-portfolio-/compose.ec2.yaml pull && \
                           sudo env IMAGE_TAG=build-$BUILD_NUMBER docker compose -f /home/ubuntu/My-portfolio-/compose.ec2.yaml up -d && \
                           sudo env IMAGE_TAG=build-$BUILD_NUMBER docker compose -f /home/ubuntu/My-portfolio-/compose.ec2.yaml ps"
                    '''
                }
            }
        }
    }

    post {
        failure {
            sh 'docker compose logs --tail=100 app nginx || true'
        }
    }
}
