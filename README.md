# 🎵 Music Streaming Platform

A full-stack music streaming application built with **Express.js** backend and **MySQL** database.

---

## 📁 Project Structure

```
music_streaming_project/
├── audio/                          # Audio files directory (ADD YOUR .mp3 FILES HERE)
│   ├── taylor_swift/
│   ├── ed_sheeran/
│   ├── adele/
│   └── ... (other artists)
├── login.html                      # Entry point - User & Artist login
├── register.html                   # User registration form
├── artist-register.html            # Artist registration form
├── dashboard.html                  # User dashboard (search, playlists, play songs)
├── artist-dashboard.html           # Artist dashboard (upload songs)
├── styles.css                      # All styles consolidated
├── server.js                       # Express backend with all routes
├── database.sql                    # MySQL schema and sample data
├── package.json                    # Node.js dependencies
└── README.md                       # This file
```

---

## 🚀 Quick Start

### 1️⃣ Database Setup
```bash
# Open MySQL Workbench or command line
mysql -u root -p

# Create database and run schema
CREATE DATABASE music_streaming;
USE music_streaming;
SOURCE database.sql;
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Add Audio Files (IMPORTANT!)
The database contains 200+ songs, but you need to add the actual .mp3 files for playback:

1. Download .mp3 files for the songs in the database
2. Place them in the correct artist folders under `audio/`
3. File names should match the `Audio_file` path in the database

Example:
```
audio/taylor_swift/love_story.mp3
audio/ed_sheeran/shape_of_you.mp3
audio/adele/hello.mp3
```

**Note:** If audio files are missing, the player will show a warning but all other features work.

### 4️⃣ Start Server
```bash
npm start
# Server runs on http://localhost:3001
```

### 5️⃣ Open in Browser
- Navigate to: `http://localhost:3001`
- Login or register a new user account

---

## ✨ Features

### 👤 User Features
- ✅ User registration and login
- ✅ Browse 200+ songs from 30+ artists
- ✅ Advanced search and filtering:
  - Search by song title
  - Filter by artist
  - Filter by album
  - Filter by genre
  - Sort by date, title, artist
- ✅ Create and manage custom playlists
- ✅ Add/remove songs from playlists
- ✅ Working music player with queue:
  - Play, pause, next, previous
  - Progress bar and time display
  - Queue management (current, next, next-to-next)
  - Playlist playback
- ✅ Artist view with albums and songs
- ✅ Persistent playlist data
- ✅ Logout

### 🎤 Artist Features
- ✅ Artist registration and login
- ✅ Upload new songs
- ✅ View uploaded songs
- ✅ Auto-associate songs with artist
- ✅ Logout

---

## 🔐 Test Credentials

### User Login
- **Email:** user@example.com
- **Password:** password123

### Artist Login
- **Email:** artist@example.com  
- **Password:** artistpass

*Note: Register your own accounts for actual testing*

---

## 🗄️ Database Tables

| Table | Purpose |
|-------|---------|
| `USER` | User accounts |
| `ARTIST` | Artist accounts with genres |
| `ALBUM` | Album catalog linked to artists |
| `SONG` | Song catalog with artist/album links |
| `GENRE` | Genre categories |
| `playlists` | User playlists |
| `playlist_songs` | Songs in playlists |

---

## 🎵 Music Library

The database now includes **200+ songs** from **30+ artists** across multiple genres:

### Featured Artists:
- Taylor Swift (15 songs across 4 albums)
- Ed Sheeran (11 songs across 3 albums)
- Adele (9 songs across 3 albums)
- Bruno Mars (9 songs across 3 albums)
- Billie Eilish (6 songs across 2 albums)
- The Weeknd (7 songs across 3 albums)
- And many more...

### Genres:
Pop, Rock, Hip-Hop, R&B, Jazz, Metal, Reggaeton, Classical, Electronic, etc.

---

## 🎧 Audio Playback

To enable music playback:
1. Add .mp3 files to the `audio/` directory structure
2. Ensure filenames match the database `Audio_file` paths
3. The player supports:
   - Single song playback
   - Playlist/queue playback
   - Progress tracking
   - Auto-advance to next song

---

## 🔧 API Endpoints

### Songs
- `GET /songs` - Get all songs with artist/album info
- `GET /songs/search?q=...&artist=...&album=...&genre=...&sort=...` - Search/filter songs

### Artists
- `GET /artists` - Get all artists
- `GET /artists/:id/songs` - Get artist's songs
- `GET /artists/:id/albums` - Get artist's albums

### Albums
- `GET /albums` - Get all albums
- `GET /albums/:id/songs` - Get album's songs

### Playlists
- `GET /playlists/:userId` - Get user playlists
- `POST /playlists` - Create playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `GET /playlists/:id/songs` - Get playlist songs
- `POST /playlists/:id/songs` - Add song to playlist
- `DELETE /playlists/:id/songs/:songId` - Remove song from playlist

### Queue/Player
- `GET /user/:userId/queue` - Get user queue
- `POST /user/:userId/queue` - Update user queue
- `POST /user/:userId/queue/next` - Play next song
- `POST /user/:userId/queue/previous` - Play previous song
- `POST /user/:userId/queue/toggle` - Toggle play/pause

---

## 🐛 Troubleshooting

### Audio Not Playing
- Check that .mp3 files exist in the correct paths
- Ensure filenames match database entries exactly
- Check browser console for errors

### Database Connection Issues
- Verify MySQL is running
- Check credentials in server.js
- Ensure database and tables are created

### Playlist Not Saving
- Check network connection
- Verify user is logged in
- Check browser console for API errors

---

## 🚀 Future Enhancements

- User profile management
- Song upload for artists
- Social features (following, sharing)
- Advanced audio controls (shuffle, repeat)
- Lyrics display
- Offline playback
- Mobile responsive design improvements

---

## 📡 API Endpoints

### Authentication
- `POST /register` - User registration
- `POST /login` - User login
- `POST /artist/register` - Artist registration
- `POST /artist-login` - Artist login

### Songs
- `GET /songs` - Get all songs
- `GET /songs/search?q=query` - Search songs
- `POST /songs` - Add new song (artist)
- `GET /artist/:artistId/songs` - Get artist's songs

### Playlists
- `POST /playlists` - Create playlist
- `GET /playlists/:userId` - Get user playlists
- `POST /playlists/:playlistId/songs` - Add song to playlist
- `GET /playlists/:playlistId/songs` - Get playlist songs

---

## ⚙️ Configuration

Edit `server.js` to configure:
```javascript
const port = process.env.PORT || 3001;

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Max@1568',  // ⚠️ Change to your MySQL password
    database: 'music_streaming'
});
```

---

## 🧹 Project Cleanup Completed

✅ **Removed 7 unnecessary files:**
- insert_songs.js (DB utility)
- query_songs.js (DB utility)
- update_songs.js (DB utility)
- setup.js (Setup utility)
- setup_schema.js (Setup utility)
- temp_seed_artist.js (Temporary file)
- artist.html (Placeholder)

✅ **Kept 9 essential files:**
- 4 HTML pages (login, register, dashboards)
- 1 CSS file (consolidated styles)
- 1 server (Express backend)
- 1 database schema
- 2 config files (package.json, README)

---

## 🐛 Troubleshooting

**Database connection error?**
- Check MySQL is running
- Verify password in `server.js` matches your MySQL password
- Ensure `music_streaming` database exists

**Port 3001 already in use?**
```bash
# Set custom port
PORT=3002 npm start
```

**Songs not loading?**
- Verify server is running: `http://localhost:3001`
- Check browser console for errors
- Ensure database tables have data

---

## 📝 Development Notes

- **Frontend:** Vanilla JavaScript (no frameworks)
- **Backend:** Express.js
- **Database:** MySQL with InnoDB
- **All HTML contains inline scripts** - no separate JS files needed
- **Lightweight & efficient** - minimal dependencies

---

## 📄 License

MIT License - Feel free to use and modify

---

**Last Updated:** April 2026 | **Version:** 1.0.0 (Cleaned & Optimized)
