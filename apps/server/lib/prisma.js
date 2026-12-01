// REMINDER - this code creates and exports a single Prisma Client instance that the backend can reuse to communicate with the database. It's the application's centralized database connection/client setup.

require("dotenv").config(); // Prisma uses the DATABASE_URL to know how to connect to the database. This matters: The database credentials stay outside of the application code

const { PrismaClient } = require("@prisma/client"); // This imports the PrismaClient constructor from Prisma. Prisma Client is the tool that allows the JavaScript backend to interact with the database without manually writing SQL queries for everything.

const prisma = new PrismaClient(); // Create a Prisma Client instance

module.exports = prisma;
