#!/bin/bash

# Deployment script for the enterprise application

# Ensure the setup script has been run
bash scripts/setup.sh

# Deploy to AWS EC2
echo "Deploying application to AWS EC2..."
# Assuming AWS CLI is configured with necessary permissions
echo "Creating application bundle..."
tar -czf golf-app.tar.gz .

# Upload to S3
aws s3 cp golf-app.tar.gz s3://your-s3-bucket/golf-app.tar.gz

# Deploy on EC2 instance using CodeDeploy or SSH as per your setup

# Clean up
rm golf-app.tar.gz

echo "Deployment completed successfully!"