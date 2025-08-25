import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with GolfBuddy
9.2
golf
Moderate; requires user profile management and event scheduling features. Complexity
Social networking in sports
Problem&#x2F;Gap
Difficulty in finding compatible playing partners with similar skill levels and schedules.
Solution
A social networking app connecting golfers based on skill level, location, and availability.
Key Features

Profile creation with skill assessment
Matchmaking for compatible playing partners
Event organization
Integration with calendar apps
Community forums
Target Audience
Golfers seeking to expand their social circle and find regular playing partners.
Monetization
Freemium model with premium features for event management and advanced matchmaking.
Market Size
Growing interest in social sports and networking applications.
Competitive Edge
Tailored matchmaking based on detailed user profiles and preferences.", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
