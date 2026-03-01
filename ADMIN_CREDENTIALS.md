# Admin HR Credentials

## Fixed Admin Account

The system has one fixed HR admin account that is automatically created when the backend starts.

### Admin Login Details:
- **Email:** prashanthnemadi@gmail.com
- **Password:** Prashanthnemadi@1857
- **Role:** HR (Admin)

### Important Notes:

1. **Automatic Creation:** The admin account is automatically created when the Spring Boot backend starts for the first time.

2. **Single Admin:** Only this one HR admin account exists in the system. This account has full access to:
   - Post and manage job listings
   - View all applications
   - Shortlist candidates
   - Access AI match scores
   - Delete job postings

3. **Protected Email:** The admin email `prashanthnemadi@gmail.com` is protected and cannot be used for new registrations.

4. **Access HR Dashboard:** 
   - Go to http://localhost:3000/login
   - Enter the admin email and password
   - You will be redirected to the HR Dashboard

5. **Candidates:** Other users can register as candidates with their own email addresses and access the candidate dashboard.

### How to Login as Admin:

1. Open the application: http://localhost:3000
2. Click "Login"
3. Enter:
   - Email: `prashanthnemadi@gmail.com`
   - Password: `Prashanthnemadi@1857`
4. Click "Login"
5. You will be redirected to the HR Dashboard

### Security Note:

⚠️ **Important:** In a production environment, passwords should be hashed using bcrypt or similar algorithms. This implementation uses plain text passwords for development purposes only.
