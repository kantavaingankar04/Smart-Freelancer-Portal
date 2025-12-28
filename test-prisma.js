const { PrismaClient } = require('@prisma/client');

console.log('Instantiating PrismaClient...');
try {
    const prisma = new PrismaClient();
    console.log('PrismaClient instantiated successfully.');
} catch (e) {
    console.error('PrismaClient instantiation FAILED:', e);
}
