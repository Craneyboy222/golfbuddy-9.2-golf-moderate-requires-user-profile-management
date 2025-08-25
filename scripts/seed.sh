#!/bin/bash

# Database seeding script

# Run database seeds using a tool like Knex.js

# Example using Knex.js
echo "Seeding database..."
./node_modules/.bin/knex seed:run --env production

echo "Database seeding completed successfully!"