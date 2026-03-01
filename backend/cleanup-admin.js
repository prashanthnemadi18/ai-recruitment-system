// MongoDB Shell Script to cleanup duplicate admin users
// Run this in MongoDB shell: mongosh ats_db cleanup-admin.js

// Or run with: mongosh mongodb://localhost:27017/ats_db --eval "$(cat cleanup-admin.js)"

// Delete all users with admin email
db.users.deleteMany({ email: "prashanthnemadi@gmail.com" });

// Create fresh admin user
db.users.insertOne({
  name: "Prashanth Nemadi",
  email: "prashanthnemadi@gmail.com",
  password: "Prashanthnemadi@1857",
  role: "hr",
  createdAt: new Date()
});

print("✅ Admin user cleaned up and recreated successfully!");
