// Script to create admin HR user in MongoDB
// Run this with: node create-admin.js

const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const dbName = 'ats_db';

const adminUser = {
  name: 'Prashanth Nemadi',
  email: 'prashanthnemadi@gmail.com',
  password: 'Prashanthnemadi@1857', // In production, this should be hashed
  role: 'hr',
  createdAt: new Date()
};

async function createAdmin() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const usersCollection = db.collection('users');
    
    // Check if admin already exists
    const existingAdmin = await usersCollection.findOne({ email: adminUser.email });
    
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Email:', existingAdmin.email);
      console.log('Role:', existingAdmin.role);
    } else {
      // Insert admin user
      const result = await usersCollection.insertOne(adminUser);
      console.log('✅ Admin user created successfully!');
      console.log('Email:', adminUser.email);
      console.log('Password:', adminUser.password);
      console.log('Role:', adminUser.role);
      console.log('User ID:', result.insertedId);
    }
    
  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

createAdmin();
