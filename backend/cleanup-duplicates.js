// Script to clean up duplicate admin users
// Run this with: node cleanup-duplicates.js

const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const dbName = 'ats_db';
const adminEmail = 'prashanthnemadi@gmail.com';

async function cleanupDuplicates() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const usersCollection = db.collection('users');
    
    // Find all users with admin email
    const duplicates = await usersCollection.find({ email: adminEmail }).toArray();
    
    console.log(`Found ${duplicates.length} user(s) with email: ${adminEmail}`);
    
    if (duplicates.length > 0) {
      // Delete all users with this email
      const deleteResult = await usersCollection.deleteMany({ email: adminEmail });
      console.log(`Deleted ${deleteResult.deletedCount} duplicate user(s)`);
      
      // Create a single admin user
      const adminUser = {
        name: 'Prashanth Nemadi',
        email: adminEmail,
        password: 'Prashanthnemadi@1857',
        role: 'hr',
        createdAt: new Date()
      };
      
      const insertResult = await usersCollection.insertOne(adminUser);
      console.log('✅ Created fresh admin user');
      console.log('User ID:', insertResult.insertedId);
      console.log('Email:', adminUser.email);
      console.log('Password:', adminUser.password);
      console.log('Role:', adminUser.role);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

cleanupDuplicates();
