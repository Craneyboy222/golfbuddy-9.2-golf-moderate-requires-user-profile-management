#!/bin/bash

# Setup script for the enterprise application

# Update and install necessary packages
sudo apt-get update
sudo apt-get install -y nodejs npm postgresql-client

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install global npm packages
echo "Installing global npm packages..."
sudo npm install -g pm2

# Set up environment variables
echo "Setting up environment variables..."
export NODE_ENV=production
export AWS_REGION=us-west-2
export DATABASE_URL=postgres://username:password@hostname:5432/databasename

# Install local node modules
echo "Installing local npm packages..."
npm install

# Perform database migration and seeding
echo "Migrating and seeding database..."
bash scripts/migrate.sh
bash scripts/seed.sh

# Build the application
echo "Building application..."
bash scripts/build.sh

# Start application
echo "Starting application..."
pm2 start server.js --name "golf-app"

echo "Setup completed successfully!"