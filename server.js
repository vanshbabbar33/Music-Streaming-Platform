const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(__dirname));

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Max@1568', // Update with your MySQL password
    database: 'music_streaming'
});

db.connect(err => {
    if (err) {
        console.error('DB connection failed:', err);
        return;
    }
    console.log('MySQL Connected');

    // Ensure artist table has unique email constraint
    db.query("SHOW INDEX FROM ARTIST WHERE Key_name='unique_artist_email'", (indexErr, indexRows) => {
        if (indexErr) {
            console.warn('Could not show index for ARTIST:', indexErr.message);
            return;
        }
        if (!indexRows || indexRows.length === 0) {
            db.query('ALTER TABLE ARTIST ADD UNIQUE KEY unique_artist_email (Email)', (alterErr) => {
                if (alterErr) {
                    console.warn('Could not add unique index on ARTIST.Email:', alterErr.message);
                }
            });
        }
    });
});

// Serve login page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// User Register
app.post('/register', (req, res) => {
    const { username, age, email, password, country } = req.body;
    
    if (!email.includes('@')) {
        return res.status(400).json({ error: 'Email must contain @' });
    }
    
    const sql = 'INSERT INTO USER (User_Name, Age, Email, Password, Country) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [username, age, email, password, country], (err) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Email already registered' });
            }
            return res.status(500).json({ error: 'Registration failed' });
        }
        res.json({ success: true, message: 'Registered! Redirecting to login...' });
    });
});

// Artist Register
app.post('/artist/register', (req, res) => {
    const { name, email, password, genre } = req.body;
    if (!name || !email || !password || !genre) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    if (!email.includes('@')) {
        return res.status(400).json({ error: 'Email must contain @' });
    }

    const sql = 'INSERT INTO ARTIST (Name, Email, Password, Genre) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, email, password, genre], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Email already registered for artist' });
            }
            return res.status(500).json({ error: 'Artist registration failed' });
        }
        res.json({ success: true, message: 'Artist registered! Redirecting to login...' });
    });
});

// Artist Register (alias)
app.post('/register-artist', (req, res) => {
    const { name, email, password, genre } = req.body;
    if (!name || !email || !password || !genre) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    if (!email.includes('@')) {
        return res.status(400).json({ error: 'Email must contain @' });
    }

    const sql = 'INSERT INTO ARTIST (Name, Email, Password, Genre) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, email, password, genre], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Email already registered for artist' });
            }
            return res.status(500).json({ error: 'Artist registration failed' });
        }
        res.json({ success: true, message: 'Artist registered! Redirecting to login...' });
    });
});

// User Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM USER WHERE Email = ? AND Password = ?';
    db.query(sql, [email, password], (err, results) => {
        if (err || results.length === 0) {
            return res.json({ success: false, error: 'Invalid credentials' });
        }
        res.json({ 
            success: true, 
            userId: results[0].User_id,
            message: 'Login successful! Redirecting to dashboard...'
        });
    });
});

// Artist Login
app.post('/artist-login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM ARTIST WHERE Email = ? AND Password = ?';
    db.query(sql, [email, password], (err, results) => {
        if (err || results.length === 0) {
            return res.json({ success: false, error: 'Invalid artist credentials' });
        }
        res.json({ 
            success: true, 
            artistId: results[0].Artist_id,
            artistName: results[0].Name,
            message: 'Artist login successful!'
        });
    });
});

// Get all songs
app.get('/songs', (req, res) => {
    const sql = `SELECT DISTINCT s.*, g.Genre_Name as genre_name, 
                        a.Name as artist_name, al.Title as album_title
                 FROM song s 
                 LEFT JOIN genre g ON s.Genre = g.Genre_Name
                 LEFT JOIN artist a ON s.Artist_id = a.Artist_id
                 LEFT JOIN album al ON s.Album_id = al.Album_id
                 ORDER BY s.Release_date DESC`;
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Songs query error:', err);
            return res.status(500).json({ error: 'Failed to fetch songs', details: err.message });
        }
        res.json(results);
    });
});

// Get all artists
app.get('/artists', (req, res) => {
    const sql = 'SELECT Artist_id, Name, Genre FROM artist ORDER BY Name';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch artists' });
        res.json(results);
    });
});

// Get all albums
app.get('/albums', (req, res) => {
    const sql = `SELECT al.Album_id, al.Title, al.Release_date, a.Name as artist_name
                 FROM album al
                 LEFT JOIN artist a ON al.Artist_id = a.Artist_id
                 ORDER BY al.Release_date DESC`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch albums' });
        res.json(results);
    });
});

// Get all genres
app.get('/genres', (req, res) => {
    const sql = 'SELECT Genre_Name FROM genre ORDER BY Genre_Name';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch genres' });
        res.json(results);
    });
});

// Get songs by artist
app.get('/artists/:artistId/songs', (req, res) => {
    const { artistId } = req.params;
    const sql = `SELECT s.*, g.Genre_Name as genre_name, al.Title as album_title
                 FROM SONG s 
                 LEFT JOIN GENRE g ON s.Genre = g.Genre_Name
                 LEFT JOIN ALBUM al ON s.Album_id = al.Album_id
                 WHERE s.Artist_id = ?
                 ORDER BY al.Release_date DESC, s.Title ASC`;
    db.query(sql, [artistId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch artist songs' });
        res.json(results);
    });
});

// Get albums by artist
app.get('/artists/:artistId/albums', (req, res) => {
    const { artistId } = req.params;
    const sql = `SELECT al.*, 
                        (SELECT COUNT(*) FROM SONG s WHERE s.Album_id = al.Album_id) as song_count
                 FROM ALBUM al
                 WHERE al.Artist_id = ?
                 ORDER BY al.Release_date DESC`;
    db.query(sql, [artistId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch artist albums' });
        res.json(results);
    });
});

// Get songs by album
app.get('/albums/:albumId/songs', (req, res) => {
    const { albumId } = req.params;
    const sql = `SELECT s.*, g.Genre_Name as genre_name, a.Name as artist_name
                 FROM SONG s 
                 LEFT JOIN GENRE g ON s.Genre = g.Genre_Name
                 LEFT JOIN ARTIST a ON s.Artist_id = a.Artist_id
                 WHERE s.Album_id = ?
                 ORDER BY s.Title ASC`;
    db.query(sql, [albumId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch album songs' });
        res.json(results);
    });
});

// Get song info with full details
app.get('/songs/:songId/info', (req, res) => {
    const { songId } = req.params;
    const sql = `SELECT s.Song_id, s.Title, s.Genre, s.Duration, s.Release_date, s.Audio_file,
                        a.Artist_id, a.Name as artist_name,
                        al.Title as album_title,
                        g.Genre_Name as genre_name
                 FROM song s
                 LEFT JOIN artist a ON s.Artist_id = a.Artist_id
                 LEFT JOIN album al ON s.Album_id = al.Album_id
                 LEFT JOIN genre g ON s.Genre = g.Genre_Name
                 WHERE s.Song_id = ?`;
    
    db.query(sql, [songId], (err, results) => {
        if (err) {
            console.error('Song info query error:', err);
            return res.status(500).json({ error: 'Failed to fetch song info' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Song not found' });
        }
        res.json(results[0]);
    });
});

// Test database tables
app.get('/test-db', (req, res) => {
    const queries = [
        'SHOW TABLES',
        'SELECT COUNT(*) as song_count FROM song',
        'SELECT COUNT(*) as artist_count FROM artist',
        'SELECT COUNT(*) as album_count FROM album',
        'SELECT COUNT(*) as genre_count FROM genre'
    ];
    
    const results = {};
    
    const runQuery = (index) => {
        if (index >= queries.length) {
            res.json(results);
            return;
        }
        
        db.query(queries[index], (err, result) => {
            if (err) {
                results[`query_${index}`] = { error: err.message };
            } else {
                results[`query_${index}`] = result;
            }
            runQuery(index + 1);
        });
    };
    
    runQuery(0);
});

// Debug endpoint to check table structure
app.get('/debug-tables', (req, res) => {
    const queries = [
        'DESCRIBE song',
        'DESCRIBE artist', 
        'DESCRIBE album'
    ];
    
    const results = {};
    
    const runQuery = (index) => {
        if (index >= queries.length) {
            res.json(results);
            return;
        }
        
        db.query(queries[index], (err, result) => {
            if (err) {
                results[`table_${index}`] = { error: err.message };
            } else {
                results[`table_${index}`] = result;
            }
            runQuery(index + 1);
        });
    };
    
    runQuery(0);
});

// Update database schema
app.get('/update-schema', (req, res) => {
    const queries = [
        'ALTER TABLE album ADD COLUMN Artist_id INT NULL AFTER Release_date',
        'ALTER TABLE album ADD CONSTRAINT fk_album_artist FOREIGN KEY (Artist_id) REFERENCES artist(Artist_id) ON DELETE CASCADE'
    ];
    
    const results = {};
    
    const runQuery = (index) => {
        if (index >= queries.length) {
            res.json({ message: 'Schema updated successfully', results });
            return;
        }
        
        db.query(queries[index], (err, result) => {
            if (err) {
                results[`query_${index}`] = { error: err.message };
            } else {
                results[`query_${index}`] = result;
            }
            runQuery(index + 1);
        });
    };
    
    runQuery(0);
});

// Repopulate database with correct data
app.get('/repopulate-db', (req, res) => {
    const queries = [
        // Clear existing data
        'SET FOREIGN_KEY_CHECKS = 0',
        'TRUNCATE TABLE playlist_songs',
        'TRUNCATE TABLE playlists',
        'TRUNCATE TABLE playlist_song',
        'TRUNCATE TABLE playlist',
        'TRUNCATE TABLE song',
        'TRUNCATE TABLE album',
        'TRUNCATE TABLE artist',
        'TRUNCATE TABLE genre',
        'TRUNCATE TABLE subscription',
        'TRUNCATE TABLE user',
        'SET FOREIGN_KEY_CHECKS = 1',
        
        // Insert genres
        `INSERT INTO genre (Genre_Name, Description) VALUES 
        ('Pop', 'Popular music'),
        ('Rock', 'Rock music'),
        ('Hip-Hop', 'Hip hop and rap music'),
        ('R&B', 'Rhythm and blues'),
        ('Jazz', 'Jazz music'),
        ('Metal', 'Heavy metal music'),
        ('Reggaeton', 'Reggaeton music'),
        ('Country', 'Country music'),
        ('Electronic', 'Electronic dance music'),
        ('Classical', 'Classical music'),
        ('Blues', 'Blues music'),
        ('Folk', 'Folk music'),
        ('Indie', 'Independent music'),
        ('Alternative', 'Alternative rock'),
        ('Punk', 'Punk rock')`,
        
        // Insert artists
        `INSERT INTO artist (Name, Email, Password, Genre) VALUES 
        ('Default Artist', 'artist@test.com', '123456', 'Pop'),
        ('Taylor Swift', 'taylor@swift.com', 'password123', 'Pop'),
        ('Ed Sheeran', 'ed@sheeran.com', 'password123', 'Pop'),
        ('Adele', 'adele@adele.com', 'password123', 'Pop'),
        ('Bruno Mars', 'bruno@mars.com', 'password123', 'Pop'),
        ('Billie Eilish', 'billie@eilish.com', 'password123', 'Pop'),
        ('The Weeknd', 'the@weeknd.com', 'password123', 'R&B'),
        ('Dua Lipa', 'dua@lipa.com', 'password123', 'Pop'),
        ('Harry Styles', 'harry@styles.com', 'password123', 'Pop'),
        ('Olivia Rodrigo', 'olivia@rodrigo.com', 'password123', 'Pop'),
        ('Bad Bunny', 'bad@bunny.com', 'password123', 'Reggaeton'),
        ('Drake', 'drake@drake.com', 'password123', 'Hip-Hop'),
        ('Kanye West', 'kanye@west.com', 'password123', 'Hip-Hop'),
        ('Ariana Grande', 'ariana@grande.com', 'password123', 'Pop'),
        ('Justin Bieber', 'justin@bieber.com', 'password123', 'Pop'),
        ('Lady Gaga', 'lady@gaga.com', 'password123', 'Pop'),
        ('Michael Bublé', 'michael@buble.com', 'password123', 'Jazz'),
        ('Frank Sinatra', 'frank@sinatra.com', 'password123', 'Jazz'),
        ('Queen', 'queen@queen.com', 'password123', 'Rock'),
        ('The Beatles', 'beatles@beatles.com', 'password123', 'Rock'),
        ('Pink Floyd', 'pink@floyd.com', 'password123', 'Rock'),
        ('Led Zeppelin', 'led@zeppelin.com', 'password123', 'Rock'),
        ('AC/DC', 'acdc@acdc.com', 'password123', 'Rock'),
        ('Guns N Roses', 'gunsnroses@gnr.com', 'password123', 'Rock'),
        ('Metallica', 'metallica@metallica.com', 'password123', 'Metal'),
        ('Iron Maiden', 'iron@maiden.com', 'password123', 'Metal'),
        ('Black Sabbath', 'black@sabbath.com', 'password123', 'Metal'),
        ('Miles Davis', 'miles@davis.com', 'password123', 'Jazz'),
        ('John Coltrane', 'john@coltrane.com', 'password123', 'Jazz'),
        ('Louis Armstrong', 'louis@armstrong.com', 'password123', 'Jazz')`,
        
        // Insert albums
        `INSERT INTO album (Title, Release_date, Artist_id) VALUES 
        ('Greatest Hits', '2023-06-01', 1),
        ('Fearless', '2008-11-11', 2),
        ('1989', '2014-10-27', 2),
        ('Folklore', '2020-07-24', 2),
        ('Evermore', '2020-12-11', 2),
        ('+', '2011-09-09', 3),
        ('Multiply', '2014-06-23', 3),
        ('Divide', '2017-03-03', 3),
        ('21', '2011-01-24', 4),
        ('25', '2015-11-20', 4),
        ('30', '2021-11-19', 4),
        ('Do-Wops & Hooligans', '2010-10-05', 5),
        ('Unorthodox Jukebox', '2012-12-07', 5),
        ('24K Magic', '2016-11-18', 5),
        ('When We All Fall Asleep, Where Do We Go?', '2019-03-29', 6),
        ('Happier Than Ever', '2021-07-30', 6),
        ('After Hours', '2020-03-20', 7),
        ('Starboy', '2016-11-25', 7),
        ('Dawn FM', '2022-01-07', 7),
        ('Future Nostalgia', '2020-03-27', 8),
        ('Radical Optimism', '2024-05-03', 8),
        ('Harry Styles', '2017-05-12', 9),
        ('Fine Line', '2019-12-13', 9),
        ('Harry\\'s House', '2022-05-20', 9),
        ('Sour', '2021-05-21', 10),
        ('Guts', '2023-09-08', 10),
        ('YHLQMDLG', '2020-02-29', 11),
        ('El Último Tour Del Mundo', '2020-11-27', 11),
        ('Un Verano Sin Ti', '2022-05-06', 11),
        ('Views', '2016-05-06', 12),
        ('Scorpion', '2018-06-29', 12),
        ('Certified Lover Boy', '2021-09-03', 12),
        ('Watch the Throne', '2011-08-08', 13),
        ('My Beautiful Dark Twisted Fantasy', '2010-11-22', 13),
        ('The Life of Pablo', '2016-02-14', 13),
        ('Thank U, Next', '2019-02-08', 14),
        ('Positions', '2020-10-30', 14),
        ('Sweetener', '2018-08-17', 14),
        ('Purpose', '2015-11-13', 15),
        ('Changes', '2020-02-14', 15),
        ('Justice', '2021-03-19', 15),
        ('The Fame', '2008-08-19', 16),
        ('Born This Way', '2011-05-23', 16),
        ('Chromatica', '2020-05-29', 16),
        ('Christmas', '2011-10-24', 17),
        ('Love', '2018-11-16', 17),
        ('Higher', '2022-03-25', 17),
        ('In the Wee Small Hours', '1955-04-25', 18),
        ('Songs for Swingin\\' Lovers!', '1956-03-05', 18),
        ('Come Fly with Me', '1958-01-05', 18),
        ('A Night at the Opera', '1975-11-21', 19),
        ('News of the World', '1977-10-28', 19),
        ('The Game', '1980-06-30', 19),
        ('Abbey Road', '1969-09-26', 20),
        ('Sgt. Pepper\\'s Lonely Hearts Club Band', '1967-05-26', 20),
        ('Revolver', '1966-08-05', 20),
        ('The Dark Side of the Moon', '1973-03-01', 21),
        ('Wish You Were Here', '1975-09-12', 21),
        ('The Wall', '1979-11-30', 21),
        ('Led Zeppelin IV', '1971-11-08', 22),
        ('Physical Graffiti', '1975-02-24', 22),
        ('Houses of the Holy', '1973-03-28', 22),
        ('Back in Black', '1980-07-25', 23),
        ('Highway to Hell', '1979-07-27', 23),
        ('Thunderstruck', '1990-04-10', 23),
        ('Appetite for Destruction', '1987-07-21', 24),
        ('Use Your Illusion I', '1991-09-17', 24),
        ('Use Your Illusion II', '1991-09-17', 24),
        ('Master of Puppets', '1986-03-03', 25),
        ('Ride the Lightning', '1984-07-27', 25),
        ('And Justice for All', '1988-08-25', 25),
        ('The Number of the Beast', '1982-03-22', 26),
        ('Powerslave', '1984-09-03', 26),
        ('Seventh Son of a Seventh Son', '1988-04-11', 26),
        ('Paranoid', '1970-09-18', 27),
        ('Master of Reality', '1971-07-21', 27),
        ('Black Sabbath Vol. 4', '1972-09-25', 27),
        ('Kind of Blue', '1959-08-17', 28),
        ('Birth of the Cool', '1957-02-01', 28),
        ('Miles Ahead', '1957-10-21', 28),
        ('A Love Supreme', '1965-02-01', 29),
        ('Giant Steps', '1960-05-01', 29),
        ('Blue Train', '1957-10-01', 29),
        ('What a Wonderful World', '1967-09-01', 30),
        ('Hello, Dolly!', '1964-10-01', 30),
        ('The Great Summit', '1961-02-01', 30)`,
        
        // Insert sample songs
        `INSERT INTO song (Title, Genre, Duration, Release_date, Artist_id, Album_id, Audio_file) VALUES 
        ('Love Story', 'Pop', '03:55', '2008-11-11', 2, 2, 'audio/taylor_swift/love_story.mp3'),
        ('You Belong With Me', 'Pop', '03:52', '2008-11-11', 2, 2, 'audio/taylor_swift/you_belong_with_me.mp3'),
        ('Fearless', 'Pop', '04:01', '2008-11-11', 2, 2, 'audio/taylor_swift/fearless.mp3'),
        ('Shake It Off', 'Pop', '03:39', '2014-10-27', 2, 3, 'audio/taylor_swift/shake_it_off.mp3'),
        ('Blank Space', 'Pop', '03:51', '2014-10-27', 2, 3, 'audio/taylor_swift/blank_space.mp3'),
        ('Style', 'Pop', '03:51', '2014-10-27', 2, 3, 'audio/taylor_swift/style.mp3'),
        ('Bad Blood', 'Pop', '03:31', '2014-10-27', 2, 3, 'audio/taylor_swift/bad_blood.mp3'),
        ('Wildest Dreams', 'Pop', '03:40', '2014-10-27', 2, 3, 'audio/taylor_swift/wildest_dreams.mp3'),
        ('Out of the Woods', 'Pop', '05:55', '2014-10-27', 2, 3, 'audio/taylor_swift/out_of_the_woods.mp3'),
        ('Cardigan', 'Pop', '03:59', '2020-07-24', 2, 4, 'audio/taylor_swift/cardigan.mp3'),
        ('The 1', 'Pop', '03:30', '2020-07-24', 2, 4, 'audio/taylor_swift/the_1.mp3'),
        ('Exile', 'Pop', '04:45', '2020-07-24', 2, 4, 'audio/taylor_swift/exile.mp3'),
        ('Willow', 'Pop', '03:34', '2020-12-11', 2, 5, 'audio/taylor_swift/willow.mp3'),
        ('No Body, No Crime', 'Pop', '03:35', '2020-12-11', 2, 5, 'audio/taylor_swift/no_body_no_crime.mp3'),
        ('Evermore', 'Pop', '05:04', '2020-12-11', 2, 5, 'audio/taylor_swift/evermore.mp3'),
        ('The A Team', 'Pop', '04:18', '2011-09-09', 3, 6, 'audio/ed_sheeran/the_a_team.mp3'),
        ('Lego House', 'Pop', '03:05', '2011-09-09', 3, 6, 'audio/ed_sheeran/lego_house.mp3'),
        ('Drunk', 'Pop', '03:20', '2011-09-09', 3, 6, 'audio/ed_sheeran/drunk.mp3'),
        ('Thinking Out Loud', 'Pop', '04:41', '2014-06-23', 3, 7, 'audio/ed_sheeran/thinking_out_loud.mp3'),
        ('Photograph', 'Pop', '04:18', '2014-06-23', 3, 7, 'audio/ed_sheeran/photograph.mp3'),
        ('Bloodstream', 'Pop', '05:00', '2014-06-23', 3, 7, 'audio/ed_sheeran/bloodstream.mp3'),
        ('Shape of You', 'Pop', '03:53', '2017-03-03', 3, 8, 'audio/ed_sheeran/shape_of_you.mp3'),
        ('Castle on the Hill', 'Pop', '04:21', '2017-03-03', 3, 8, 'audio/ed_sheeran/castle_on_the_hill.mp3'),
        ('Perfect', 'Pop', '04:23', '2017-03-03', 3, 8, 'audio/ed_sheeran/perfect.mp3'),
        ('Galway Girl', 'Pop', '02:50', '2017-03-03', 3, 8, 'audio/ed_sheeran/galway_girl.mp3'),
        ('Happier', 'Pop', '03:27', '2017-03-03', 3, 8, 'audio/ed_sheeran/happier.mp3'),
        ('Rolling in the Deep', 'Pop', '03:48', '2011-01-24', 4, 9, 'audio/adele/rolling_in_the_deep.mp3'),
        ('Someone Like You', 'Pop', '04:45', '2011-01-24', 4, 9, 'audio/adele/someone_like_you.mp3'),
        ('Set Fire to the Rain', 'Pop', '04:02', '2011-01-24', 4, 9, 'audio/adele/set_fire_to_the_rain.mp3'),
        ('Hello', 'Pop', '04:55', '2015-11-20', 4, 10, 'audio/adele/hello.mp3'),
        ('When We Were Young', 'Pop', '04:50', '2015-11-20', 4, 10, 'audio/adele/when_we_were_young.mp3'),
        ('Send My Love', 'Pop', '03:43', '2015-11-20', 4, 10, 'audio/adele/send_my_love.mp3'),
        ('Easy on Me', 'Pop', '03:44', '2021-11-19', 4, 11, 'audio/adele/easy_on_me.mp3'),
        ('Oh My God', 'Pop', '03:45', '2021-11-19', 4, 11, 'audio/adele/oh_my_god.mp3'),
        ('I Drink Wine', 'Pop', '06:16', '2021-11-19', 4, 11, 'audio/adele/i_drink_wine.mp3'),
        ('Just the Way You Are', 'Pop', '03:40', '2010-10-05', 5, 12, 'audio/bruno_mars/just_the_way_you_are.mp3'),
        ('Grenade', 'Pop', '03:43', '2010-10-05', 5, 12, 'audio/bruno_mars/grenade.mp3'),
        ('Lazy Song', 'Pop', '03:15', '2010-10-05', 5, 12, 'audio/bruno_mars/lazy_song.mp3'),
        ('Locked Out of Heaven', 'Pop', '03:53', '2012-12-07', 5, 13, 'audio/bruno_mars/locked_out_of_heaven.mp3'),
        ('When I Was Your Man', 'Pop', '03:33', '2012-12-07', 5, 13, 'audio/bruno_mars/when_i_was_your_man.mp3'),
        ('Treasure', 'Pop', '02:58', '2012-12-07', 5, 13, 'audio/bruno_mars/treasure.mp3'),
        ('Uptown Funk', 'Pop', '04:30', '2016-11-18', 5, 14, 'audio/bruno_mars/uptown_funk.mp3'),
        ('24K Magic', 'Pop', '03:45', '2016-11-18', 5, 14, 'audio/bruno_mars/24k_magic.mp3'),
        ('That\\'s What I Like', 'Pop', '03:26', '2016-11-18', 5, 14, 'audio/bruno_mars/thats_what_i_like.mp3'),
        ('Bad Guy', 'Pop', '03:14', '2019-03-29', 6, 15, 'audio/billie_eilish/bad_guy.mp3'),
        ('When the Party\\'s Over', 'Pop', '03:16', '2019-03-29', 6, 15, 'audio/billie_eilish/when_the_partys_over.mp3'),
        ('Bury a Friend', 'Pop', '03:13', '2019-03-29', 6, 15, 'audio/billie_eilish/bury_a_friend.mp3'),
        ('Therefore I Am', 'Pop', '02:53', '2021-07-30', 6, 16, 'audio/billie_eilish/therefore_i_am.mp3'),
        ('Happier Than Ever', 'Pop', '04:58', '2021-07-30', 6, 16, 'audio/billie_eilish/happier_than_ever.mp3'),
        ('TV', 'Pop', '04:41', '2021-07-30', 6, 16, 'audio/billie_eilish/tv.mp3'),
        ('Blinding Lights', 'R&B', '03:20', '2020-03-20', 7, 17, 'audio/the_weeknd/blinding_lights.mp3'),
        ('Heartless', 'R&B', '03:18', '2020-03-20', 7, 17, 'audio/the_weeknd/heartless.mp3'),
        ('Save Your Tears', 'R&B', '03:35', '2020-03-20', 7, 17, 'audio/the_weeknd/save_your_tears.mp3')`,
        
        // Insert users and subscriptions
        `INSERT INTO user (User_Name, Age, Email, Password, Country) VALUES 
        ('John Doe', 22, 'john@example.com', 'pass123', 'USA'),
        ('Jane Smith', 25, 'jane@example.com', 'pass456', 'Canada'),
        ('Alice Johnson', 28, 'alice@example.com', 'pass789', 'UK'),
        ('Bob Wilson', 30, 'bob@example.com', 'pass101', 'Australia')`,
        
        `INSERT INTO subscription (Plan_Name, Price, Duration) VALUES 
        ('Basic', 9.99, 30),
        ('Premium', 19.99, 90)`
    ];
    
    const results = {};
    
    const runQuery = (index) => {
        if (index >= queries.length) {
            res.json({ message: 'Database repopulated successfully', results });
            return;
        }
        
        db.query(queries[index], (err, result) => {
            if (err) {
                results[`query_${index}`] = { error: err.message };
            } else {
                results[`query_${index}`] = result;
            }
            runQuery(index + 1);
        });
    };
    
    runQuery(0);
});

// Search songs with filters
app.get('/songs/search', (req, res) => {
    const { q, artist, album, genre, sort } = req.query;
    let sql = `SELECT DISTINCT s.*, g.Genre_Name as genre_name, 
                      a.Name as artist_name, al.Title as album_title
               FROM song s 
               LEFT JOIN genre g ON s.Genre = g.Genre_Name
               LEFT JOIN artist a ON s.Artist_id = a.Artist_id
               LEFT JOIN album al ON s.Album_id = al.Album_id
               WHERE 1=1`;
    
    const params = [];
    
    if (q) {
        sql += ' AND s.Title LIKE ?';
        params.push(`%${q}%`);
    }
    
    if (artist) {
        sql += ' AND a.Name LIKE ?';
        params.push(`%${artist}%`);
    }
    
    if (album) {
        sql += ' AND al.Title LIKE ?';
        params.push(`%${album}%`);
    }
    
    if (genre) {
        sql += ' AND s.Genre = ?';
        params.push(genre);
    }
    
    // Sorting
    if (sort === 'title_asc') {
        sql += ' ORDER BY s.Title ASC';
    } else if (sort === 'title_desc') {
        sql += ' ORDER BY s.Title DESC';
    } else if (sort === 'artist_asc') {
        sql += ' ORDER BY a.Name ASC';
    } else if (sort === 'artist_desc') {
        sql += ' ORDER BY a.Name DESC';
    } else if (sort === 'newest') {
        sql += ' ORDER BY s.Release_date DESC';
    } else if (sort === 'oldest') {
        sql += ' ORDER BY s.Release_date ASC';
    } else {
        sql += ' ORDER BY s.Release_date DESC';
    }
    
    db.query(sql, params, (err, results) => {
        if (err) return res.status(500).json({ error: 'Search failed' });
        res.json(results);
    });
});

// Add song (artist)
app.post('/songs', (req, res) => {
    const { title, genre, duration, release_date, artist_id } = req.body;
    if (!artist_id) {
        return res.status(400).json({ error: 'artist_id required' });
    }

    const checkSql = 'SELECT * FROM SONG WHERE Title = ? AND Artist_id = ?';
    db.query(checkSql, [title, artist_id], (err, existing) => {
        if (err) return res.status(500).json({ error: 'Failed to validate song title' });
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Duplicate song title for this artist' });
        }

        const sql = 'INSERT INTO SONG (Title, Genre, Duration, Release_date, Artist_id) VALUES (?, ?, ?, ?, ?)';
        db.query(sql, [title, genre, duration, release_date, artist_id], (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to add song' });
            }
            res.json({ success: true, message: 'Song added!' });
        });
    });
});

// Create playlist
app.post('/playlists', (req, res) => {
    const { playlist_name, user_id } = req.body;
    if (!playlist_name || !user_id) {
        return res.status(400).json({ error: 'playlist_name and user_id are required' });
    }
    const sql = 'INSERT INTO playlists (user_id, playlist_name) VALUES (?, ?)';
    db.query(sql, [user_id, playlist_name], (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to create playlist' });
        res.json({ success: true, playlistId: result.insertId });
    });
});

// Delete playlist (legacy route)
app.delete('/playlists/:playlistId', (req, res) => {
    const { playlistId } = req.params;
    const sqlDeleteSongs = 'DELETE FROM playlist_songs WHERE playlist_id = ?';
    const sqlDeletePlaylist = 'DELETE FROM playlists WHERE playlist_id = ?';

    db.query(sqlDeleteSongs, [playlistId], (err) => {
        if (err) return res.status(500).json({ error: 'Failed to delete playlist songs' });

        db.query(sqlDeletePlaylist, [playlistId], (err) => {
            if (err) return res.status(500).json({ error: 'Failed to delete playlist' });
            res.json({ success: true });
        });
    });
});

// Delete playlist (API route)
app.delete('/api/playlists/:playlistId', async (req, res) => {
    const { playlistId } = req.params;
    console.log('Deleting playlist:', playlistId);

    try {
        const conn = db.promise();
        await conn.execute('DELETE FROM playlist_songs WHERE playlist_id = ?', [playlistId]);
        const [result] = await conn.execute('DELETE FROM playlists WHERE playlist_id = ?', [playlistId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Playlist not found' });
        }

        res.status(200).json({ success: true, message: 'Playlist deleted successfully' });
    } catch (err) {
        console.error('Delete playlist error:', err);
        res.status(500).json({ error: 'Delete failed' });
    }
});

// Add song to playlist
app.post('/playlists/:playlistId/songs', (req, res) => {
    const { playlistId } = req.params;
    const { song_id } = req.body;
    if (!song_id) {
        return res.status(400).json({ error: 'song_id required' });
    }
    const checkSql = 'SELECT * FROM playlist_songs WHERE playlist_id = ? AND song_id = ?';
    db.query(checkSql, [playlistId, song_id], (err, existing) => {
        if (err) return res.status(500).json({ error: 'Failed to validate playlist song' });
        if (existing.length > 0) {
            return res.json({ success: true, message: 'Song already in playlist' });
        }
        const sql = 'INSERT INTO playlist_songs (playlist_id, song_id) VALUES (?, ?)';
        db.query(sql, [playlistId, song_id], (err) => {
            if (err) return res.status(500).json({ error: 'Failed to add to playlist' });
            res.json({ success: true });
        });
    });
});

// Get user playlists with songs
app.get('/playlists/:userId', (req, res) => {
    const { userId } = req.params;
    const sql = `SELECT p.playlist_id, p.playlist_name, 
                        GROUP_CONCAT(CONCAT(s.Song_id,':',s.Title) SEPARATOR '||') as songs
                 FROM playlists p
                 LEFT JOIN playlist_songs ps ON p.playlist_id = ps.playlist_id
                 LEFT JOIN SONG s ON ps.song_id = s.Song_id
                 WHERE p.user_id = ?
                 GROUP BY p.playlist_id`;
    db.query(sql, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch playlists' });
        res.json(results);
    });
});

// Get playlist songs with queue info
app.get('/playlists/:playlistId/songs', (req, res) => {
    const { playlistId } = req.params;
    const sql = `SELECT s.*, g.Genre_Name as genre_name, a.Name as artist_name, al.Title as album_title
                 FROM SONG s 
                 JOIN playlist_songs ps ON s.Song_id = ps.song_id
                 LEFT JOIN GENRE g ON s.Genre = g.Genre_Name
                 LEFT JOIN ARTIST a ON s.Artist_id = a.Artist_id
                 LEFT JOIN ALBUM al ON s.Album_id = al.Album_id
                 WHERE ps.playlist_id = ?
                 ORDER BY ps.added_at ASC`;
    db.query(sql, [playlistId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch playlist songs' });
        res.json(results);
    });
});

// Remove song from playlist
app.delete('/playlists/:playlistId/songs/:songId', (req, res) => {
    const { playlistId, songId } = req.params;
    const sql = 'DELETE FROM playlist_songs WHERE playlist_id = ? AND song_id = ?';
    db.query(sql, [playlistId, songId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to remove song from playlist' });
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Song not found in playlist' });
        }
        res.json({ success: true, message: 'Song removed from playlist' });
    });
});

// Get current playing queue for user
let userQueues = {}; // In-memory storage for demo (should be in database for production)

app.get('/user/:userId/queue', (req, res) => {
    const { userId } = req.params;
    const queue = userQueues[userId] || {
        currentSong: null,
        queue: [],
        currentIndex: -1,
        isPlaying: false
    };
    res.json(queue);
});

// Update user queue
app.post('/user/:userId/queue', (req, res) => {
    const { userId } = req.params;
    const { currentSong, queue, currentIndex, isPlaying } = req.body;
    
    userQueues[userId] = {
        currentSong,
        queue: queue || [],
        currentIndex: currentIndex || 0,
        isPlaying: isPlaying || false,
        lastUpdated: new Date()
    };
    
    res.json({ success: true, queue: userQueues[userId] });
});

// Play next song in queue
app.post('/user/:userId/queue/next', (req, res) => {
    const { userId } = req.params;
    const queue = userQueues[userId];
    
    if (!queue || !queue.queue || queue.queue.length === 0) {
        return res.status(400).json({ error: 'No queue available' });
    }
    
    queue.currentIndex = (queue.currentIndex + 1) % queue.queue.length;
    queue.currentSong = queue.queue[queue.currentIndex];
    queue.isPlaying = true;
    
    res.json({ success: true, currentSong: queue.currentSong, index: queue.currentIndex });
});

// Play previous song in queue
app.post('/user/:userId/queue/previous', (req, res) => {
    const { userId } = req.params;
    const queue = userQueues[userId];
    
    if (!queue || !queue.queue || queue.queue.length === 0) {
        return res.status(400).json({ error: 'No queue available' });
    }
    
    queue.currentIndex = queue.currentIndex > 0 ? queue.currentIndex - 1 : queue.queue.length - 1;
    queue.currentSong = queue.queue[queue.currentIndex];
    queue.isPlaying = true;
    
    res.json({ success: true, currentSong: queue.currentSong, index: queue.currentIndex });
});

// Toggle play/pause
app.post('/user/:userId/queue/toggle', (req, res) => {
    const { userId } = req.params;
    const queue = userQueues[userId];
    
    if (!queue) {
        return res.status(400).json({ error: 'No queue available' });
    }
    
    queue.isPlaying = !queue.isPlaying;
    res.json({ success: true, isPlaying: queue.isPlaying });
});

// ====== SERVER STARTUP ======
const server = app.listen(port, '0.0.0.0', () => {
    console.log('==================================');
    console.log(`✓ Server running at http://localhost:${port}`);
    console.log('==================================');
    console.log('Server status: ACTIVE');
    console.log(`Port: ${port}`);
    console.log('Press Ctrl+C to stop the server');
    console.log('==================================');
});

// Handle server errors
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ ERROR: Port ${port} is already in use!`);
        console.error('   Either:');
        console.error(`   1. Stop the process using port ${port}`);
        console.error(`   2. Use a different port: PORT=3002 node server.js`);
        console.error('   3. Wait a moment and try again\n');
        process.exit(1);
    } else if (err.code === 'EACCES') {
        console.error(`\n❌ ERROR: Permission denied to use port ${port}`);
        console.error('   Please use a port number above 1024 or run with admin privileges\n');
        process.exit(1);
    } else {
        console.error(`\n❌ Server Error: ${err.message}\n`);
        process.exit(1);
    }
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n🛑 SIGTERM received, shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        if (db) {
            db.end((err) => {
                if (err) console.error('Error closing database:', err.message);
                console.log('Database connection closed');
                process.exit(0);
            });
        } else {
            process.exit(0);
        }
    });
});

process.on('SIGINT', () => {
    console.log('\n🛑 SIGINT received, shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        if (db) {
            db.end((err) => {
                if (err) console.error('Error closing database:', err.message);
                console.log('Database connection closed');
                process.exit(0);
            });
        } else {
            process.exit(0);
        }
    });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('\n❌ UNCAUGHT EXCEPTION:');
    console.error(err);
    console.error('\nServer will continue running...\n');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('\n❌ UNHANDLED PROMISE REJECTION:');
    console.error('Promise:', promise);
    console.error('Reason:', reason);
    console.error('\nServer will continue running...\n');
});

// Export for testing purposes
module.exports = { app, server, db };
