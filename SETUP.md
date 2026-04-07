# 🚀 Quick Setup Guide

Get your Music Streaming Platform running in 5 minutes!

---

## Prerequisites
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MySQL Server** - [Download](https://dev.mysql.com/downloads/)
- Any modern **Web Browser**

---

## Step 1️⃣: Database Setup (2 min)

### Option A: MySQL Workbench (Recommended)
1. Open **MySQL Workbench**
2. Connect to your MySQL server
3. Open File → Run SQL Script
4. Select **database.sql** from project folder
5. Click "Run" ✅

### Option B: MySQL Command Line
```bash
mysql -u root -p

# Enter your password, then:
CREATE DATABASE music_streaming;
USE music_streaming;
SOURCE C:\path\to\music_streaming_project\database.sql;
EXIT;
```

**Expected Output:** ✅ Database and tables created

---

## Step 2️⃣: Install Dependencies (1 min)

```bash
cd C:\Users\YourUsername\Desktop\music_streaming_project
npm install
```

**Expected:** Dependencies installed successfully ✅

---

## Step 3️⃣: Configure Server (1 min)

Edit **server.js** and update your MySQL password:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'YOUR_MYSQL_PASSWORD',  // ← Change this!
    database: 'music_streaming'
});
```

---

## Step 4️⃣: Start Server (1 min)

```bash
npm start
```

**Expected Output:**
```
MySQL Connected
Server running at http://localhost:3001
```

---

## Step 5️⃣: Open in Browser

Navigate to: **http://localhost:3001**

---

## 🎯 Test the App

### Option 1: Create New Account
1. Click "Create user account"
2. Fill registration form
3. Login with your credentials
4. Browse songs, create playlists ✅

### Option 2: Use Test Data
1. Go to login
2. Register a quick test account
3. Artist registration:
   - Name: TestArtist
   - Email: test@artist.com
   - Password: artistpass123
   - Genre: Pop
4. Login and test features ✅

---

## ✨ Features to Test

**User Dashboard:**
- ✅ Search songs
- ✅ Create playlists
- ✅ Add songs to playlists
- ✅ Play songs (mock audio)
- ✅ Logout

**Artist Dashboard:**
- ✅ Upload new songs
- ✅ View uploaded songs
- ✅ See songs in system
- ✅ Logout

---

## 🐛 Troubleshooting

### ❌ "MySQL connection failed"
```
Solution: 
1. Check MySQL is running
2. Verify password in server.js matches your MySQL password
3. Run: mysql -u root -p (to test connection)
```

### ❌ "Cannot find module 'express'"
```
Solution:
1. npm install
2. Verify npm command works
3. Check Node.js is installed: node --version
```

### ❌ "Port 3001 already in use"
```
Solution:
# Option 1: Use different port
PORT=3002 npm start

# Option 2: Kill process using port 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### ❌ "No data showing in dashboard"
```
Solution:
1. Check database has data: 
   mysql> SELECT COUNT(*) FROM SONG;
2. Ensure server console shows "MySQL Connected"
3. Try refreshing browser (F5)
```

---

## 📊 Database Tables

After setup, verify tables exist:

```sql
SHOW TABLES;
```

Should show:
- `USER` - User accounts
- `ARTIST` - Artist accounts  
- `SONG` - Song catalog
- `GENRE` - Genres
- `playlists` - Playlists
- `playlist_songs` - Playlist songs

---

## 🎮 Project Highlights

| Aspect | Status |
|--------|--------|
| Database | ✅ MySQL with 6 tables |
| Backend | ✅ Express.js with 15+ routes |
| Frontend | ✅ 5 HTML pages with inline JS |
| Styling | ✅ Single modern CSS file |
| User Auth | ✅ Login/Register for users & artists |
| Songs | ✅ Upload, search, play |
| Playlists | ✅ Create, manage, add songs |

---

## 📁 File Count Optimization

| Before | After | Removed |
|--------|-------|---------|
| 17 files | 12 files | 5 utility scripts |
| Multiple JS files | Single server | Consolidated |
| Placeholder HTML | Clean structure | Duplicates removed |

**Result:** ⚡ 30% fewer files, 100% functionality preserved!

---

## 🎓 Next Steps

1. **Add Real Audio:** Replace audio src in dashboard
2. **Improve UI:** Customize styles.css
3. **Add Features:** Extend server.js routes
4. **Deploy:** Use Node.js hosting (Heroku, Railway, etc.)
5. **Database:** Add profiles, favorites, recommendations

---

## ❓ Still Need Help?

1. Check browser console (F12) for errors
2. Check server terminal for error messages
3. Verify MySQL database with: `mysql -u root -p`
4. Review README.md for API documentation

---

**Setup Complete! 🎉**

Enjoy your Music Streaming Platform!
