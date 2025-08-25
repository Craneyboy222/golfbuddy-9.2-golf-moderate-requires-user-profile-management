#!/bin/bash

# Build script for the enterprise application

# Build the frontend
cd frontend
npm run build
cd ..

# Build the backend (if applicable)
# echo "Building backend..."
# npm run build

# Package the application for production
mkdir -p dist
cp -r frontend/build/* dist/

# Optionally, compress the build for deployment
echo "Packaging build..."
tar -czf golf-app-build.tar.gz dist

echo "Build completed successfully!"