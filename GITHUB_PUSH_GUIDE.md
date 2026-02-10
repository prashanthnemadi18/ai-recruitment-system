# 🚀 Push Project to GitHub - Complete Guide

## Prerequisites
- Git installed on your system
- GitHub account created
- Project ready to push

---

## 📋 Step-by-Step Instructions

### **Step 1: Initialize Git Repository**

Open PowerShell in your project root directory:
```bash
cd "D:\AI-based recruitment system"
git init
```

### **Step 2: Configure Git (First Time Only)**

Set your name and email:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### **Step 3: Add All Files**

```bash
git add .
```

### **Step 4: Create First Commit**

```bash
git commit -m "Initial commit: AI-based Recruitment System with NLP"
```

### **Step 5: Create GitHub Repository**

1. Go to: https://github.com/new
2. Repository name: `ai-recruitment-system` (or any name you want)
3. Description: `AI-powered Applicant Tracking System with NLP resume analysis`
4. Choose: **Public** or **Private**
5. **DO NOT** check "Initialize with README" (we already have one)
6. Click **"Create repository"**

### **Step 6: Link Local Repository to GitHub**

Copy the commands from GitHub (they'll look like this):
```bash
git remote add origin https://github.com/YOUR-USERNAME/ai-recruitment-system.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### **Step 7: Push to GitHub**

```bash
git push -u origin main
```

You'll be prompted to login to GitHub.

---

## 🔐 Important: Protect Sensitive Information

Before pushing, make sure these files are in `.gitignore`:

✅ Already protected:
- `node_modules/`
- `venv/`
- `target/`
- `.env` files
- `__pycache__/`

⚠️ **IMPORTANT**: If you have MongoDB Atlas credentials in `application.properties`, create an environment variable instead!

---

## 🎯 Quick Copy-Paste Commands

**All in one (replace YOUR-USERNAME):**

```bash
cd "D:\AI-based recruitment system"
git init
git add .
git commit -m "Initial commit: AI-based Recruitment System with NLP"
git remote add origin https://github.com/YOUR-USERNAME/ai-recruitment-system.git
git branch -M main
git push -u origin main
```

---

## 📝 Future Updates

After making changes, use these commands:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with message
git commit -m "Your commit message here"

# Push to GitHub
git push
```

---

## 🌟 Recommended Repository Settings

### **Add Topics** (on GitHub):
- `ai`
- `machine-learning`
- `nlp`
- `recruitment`
- `applicant-tracking-system`
- `react`
- `spring-boot`
- `mongodb`
- `python`
- `flask`

### **Add Description**:
```
AI-powered Applicant Tracking System with NLP resume analysis, 
TF-IDF matching, and automated candidate ranking. 
Built with React, Spring Boot, Python Flask, and MongoDB.
```

---

## 🎨 Optional: Add GitHub Badges to README

Add these at the top of your README.md:

```markdown
![React](https://img.shields.io/badge/React-18.2-blue)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green)
![Python](https://img.shields.io/badge/Python-3.8+-yellow)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
```

---

## ✅ Verification

After pushing, check:
1. Go to your GitHub repository URL
2. Verify all files are there
3. Check that README.md displays correctly
4. Ensure no sensitive data is visible

---

## 🚨 Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/ai-recruitment-system.git
```

### Error: "failed to push"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Error: "authentication failed"
- Use GitHub Personal Access Token instead of password
- Go to: Settings → Developer settings → Personal access tokens
- Generate new token with `repo` scope
- Use token as password when prompted

---

## 🎉 Done!

Your project is now on GitHub! Share the link:
```
https://github.com/YOUR-USERNAME/ai-recruitment-system
```
