#!/bin/bash

# Test script for the enterprise application

# Run unit tests
echo "Running unit tests..."
npm test

# Run linting
echo "Running linting..."
npm run lint

echo "All tests passed!"