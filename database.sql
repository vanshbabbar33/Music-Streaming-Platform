-- Music Streaming Database Schema
-- Run in MySQL Workbench: CREATE DATABASE music_streaming; USE music_streaming; SOURCE this file;

-- USER table
CREATE TABLE USER (
    User_id INT AUTO_INCREMENT PRIMARY KEY,
    User_Name VARCHAR(100),
    Age INT,
    Email VARCHAR(100) UNIQUE,
    Password VARCHAR(100),
    Country VARCHAR(100)
);

-- ARTIST table (moved before SONG to avoid foreign key issues)
CREATE TABLE ARTIST (
    Artist_id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100),
    Email VARCHAR(100) UNIQUE,
    Password VARCHAR(100),
    Genre VARCHAR(50)
);

-- ALBUM table
CREATE TABLE ALBUM (
    Album_id INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(200),
    Release_date DATE,
    Artist_id INT,
    FOREIGN KEY (Artist_id) REFERENCES ARTIST(Artist_id) ON DELETE CASCADE
);

-- GENRE table
CREATE TABLE GENRE (
    Genre_id INT AUTO_INCREMENT PRIMARY KEY,
    Genre_Name VARCHAR(100),
    Description TEXT
);

-- SONG table (now properly references both ARTIST and ALBUM)
CREATE TABLE SONG (
    Song_id INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(200),
    Genre VARCHAR(100),
    Duration TIME,
    Release_date DATE,
    Artist_id INT,
    Album_id INT,
    Audio_file VARCHAR(255), -- Path to .mp3 file
    FOREIGN KEY (Artist_id) REFERENCES ARTIST(Artist_id) ON DELETE CASCADE,
    FOREIGN KEY (Album_id) REFERENCES ALBUM(Album_id) ON DELETE SET NULL
);

-- SUBSCRIPTION table
CREATE TABLE SUBSCRIPTION (
    Subscription_id INT AUTO_INCREMENT PRIMARY KEY,
    Plan_Name VARCHAR(100),
    Price DECIMAL(10,2),
    Duration INT
);

-- PLAYLIST table (legacy - keeping for compatibility)
CREATE TABLE PLAYLIST (
    Playlist_id INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(200),
    User_id INT,
    Created_date DATE,
    FOREIGN KEY (User_id) REFERENCES USER(User_id) ON DELETE CASCADE
);

-- PLAYLIST_SONG junction (legacy - keeping for compatibility)
CREATE TABLE PLAYLIST_SONG (
    Playlist_id INT,
    Song_id INT,
    PRIMARY KEY (Playlist_id, Song_id),
    FOREIGN KEY (Playlist_id) REFERENCES PLAYLIST(Playlist_id) ON DELETE CASCADE,
    FOREIGN KEY (Song_id) REFERENCES SONG(Song_id) ON DELETE CASCADE
);

-- New user playlists table
CREATE TABLE IF NOT EXISTS playlists (
    playlist_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    playlist_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES USER(User_id) ON DELETE CASCADE
);

-- New playlist songs table
CREATE TABLE IF NOT EXISTS playlist_songs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    playlist_id INT,
    song_id INT,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY (playlist_id, song_id),
    FOREIGN KEY (playlist_id) REFERENCES playlists(playlist_id) ON DELETE CASCADE,
    FOREIGN KEY (song_id) REFERENCES SONG(Song_id) ON DELETE CASCADE
);

-- Sample Data
INSERT INTO USER (User_Name, Age, Email, Password, Country) VALUES 
('John Doe', 22, 'john@example.com', 'pass123', 'USA'),
('Jane Smith', 25, 'jane@example.com', 'pass456', 'Canada'),
('Alice Johnson', 28, 'alice@example.com', 'pass789', 'UK'),
('Bob Wilson', 30, 'bob@example.com', 'pass101', 'Australia');

INSERT INTO ARTIST (Name, Email, Password, Genre) VALUES 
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
('Louis Armstrong', 'louis@armstrong.com', 'password123', 'Jazz');

INSERT INTO ALBUM (Title, Release_date, Artist_id) VALUES 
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
('Harry\'s House', '2022-05-20', 9),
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
('Songs for Swingin\' Lovers!', '1956-03-05', 18),
('Come Fly with Me', '1958-01-05', 18),
('A Night at the Opera', '1975-11-21', 19),
('News of the World', '1977-10-28', 19),
('The Game', '1980-06-30', 19),
('Abbey Road', '1969-09-26', 20),
('Sgt. Pepper\'s Lonely Hearts Club Band', '1967-05-26', 20),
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
('The Great Summit', '1961-02-01', 30);

INSERT INTO GENRE (Genre_Name, Description) VALUES 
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
('Punk', 'Punk rock');

INSERT INTO SUBSCRIPTION (Plan_Name, Price, Duration) VALUES 
('Basic', 9.99, 30),
('Premium', 19.99, 90);

INSERT INTO SONG (Title, Genre, Duration, Release_date, Artist_id, Album_id, Audio_file) VALUES 
-- Taylor Swift songs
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

-- Ed Sheeran songs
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

-- Adele songs
('Rolling in the Deep', 'Pop', '03:48', '2011-01-24', 4, 9, 'audio/adele/rolling_in_the_deep.mp3'),
('Someone Like You', 'Pop', '04:45', '2011-01-24', 4, 9, 'audio/adele/someone_like_you.mp3'),
('Set Fire to the Rain', 'Pop', '04:02', '2011-01-24', 4, 9, 'audio/adele/set_fire_to_the_rain.mp3'),
('Hello', 'Pop', '04:55', '2015-11-20', 4, 10, 'audio/adele/hello.mp3'),
('When We Were Young', 'Pop', '04:50', '2015-11-20', 4, 10, 'audio/adele/when_we_were_young.mp3'),
('Send My Love', 'Pop', '03:43', '2015-11-20', 4, 10, 'audio/adele/send_my_love.mp3'),
('Easy on Me', 'Pop', '03:44', '2021-11-19', 4, 11, 'audio/adele/easy_on_me.mp3'),
('Oh My God', 'Pop', '03:45', '2021-11-19', 4, 11, 'audio/adele/oh_my_god.mp3'),
('I Drink Wine', 'Pop', '06:16', '2021-11-19', 4, 11, 'audio/adele/i_drink_wine.mp3'),

-- Bruno Mars songs
('Just the Way You Are', 'Pop', '03:40', '2010-10-05', 5, 12, 'audio/bruno_mars/just_the_way_you_are.mp3'),
('Grenade', 'Pop', '03:43', '2010-10-05', 5, 12, 'audio/bruno_mars/grenade.mp3'),
('Lazy Song', 'Pop', '03:15', '2010-10-05', 5, 12, 'audio/bruno_mars/lazy_song.mp3'),
('Locked Out of Heaven', 'Pop', '03:53', '2012-12-07', 5, 13, 'audio/bruno_mars/locked_out_of_heaven.mp3'),
('When I Was Your Man', 'Pop', '03:33', '2012-12-07', 5, 13, 'audio/bruno_mars/when_i_was_your_man.mp3'),
('Treasure', 'Pop', '02:58', '2012-12-07', 5, 13, 'audio/bruno_mars/treasure.mp3'),
('Uptown Funk', 'Pop', '04:30', '2016-11-18', 5, 14, 'audio/bruno_mars/uptown_funk.mp3'),
('24K Magic', 'Pop', '03:45', '2016-11-18', 5, 14, 'audio/bruno_mars/24k_magic.mp3'),
('That\'s What I Like', 'Pop', '03:26', '2016-11-18', 5, 14, 'audio/bruno_mars/thats_what_i_like.mp3'),

-- Billie Eilish songs
('Bad Guy', 'Pop', '03:14', '2019-03-29', 6, 15, 'audio/billie_eilish/bad_guy.mp3'),
('When the Party\'s Over', 'Pop', '03:16', '2019-03-29', 6, 15, 'audio/billie_eilish/when_the_partys_over.mp3'),
('Bury a Friend', 'Pop', '03:13', '2019-03-29', 6, 15, 'audio/billie_eilish/bury_a_friend.mp3'),
('Therefore I Am', 'Pop', '02:53', '2021-07-30', 6, 16, 'audio/billie_eilish/therefore_i_am.mp3'),
('Happier Than Ever', 'Pop', '04:58', '2021-07-30', 6, 16, 'audio/billie_eilish/happier_than_ever.mp3'),
('TV', 'Pop', '04:41', '2021-07-30', 6, 16, 'audio/billie_eilish/tv.mp3'),

-- The Weeknd songs
('Blinding Lights', 'R&B', '03:20', '2020-03-20', 7, 17, 'audio/the_weeknd/blinding_lights.mp3'),
('Heartless', 'R&B', '03:18', '2020-03-20', 7, 17, 'audio/the_weeknd/heartless.mp3'),
('Save Your Tears', 'R&B', '03:35', '2020-03-20', 7, 17, 'audio/the_weeknd/save_your_tears.mp3'),
('Starboy', 'R&B', '03:50', '2016-11-25', 7, 18, 'audio/the_weeknd/starboy.mp3'),
('I Feel It Coming', 'R&B', '04:29', '2016-11-25', 7, 18, 'audio/the_weeknd/i_feel_it_coming.mp3'),
('Take My Breath', 'R&B', '03:39', '2022-01-07', 7, 19, 'audio/the_weeknd/take_my_breath.mp3'),
('Sacrifice', 'R&B', '03:08', '2022-01-07', 7, 19, 'audio/the_weeknd/sacrifice.mp3'),

-- Dua Lipa songs
('Levitating', 'Pop', '03:23', '2020-03-27', 8, 20, 'audio/dua_lipa/levitating.mp3'),
('Don\'t Start Now', 'Pop', '03:03', '2020-03-27', 8, 20, 'audio/dua_lipa/dont_start_now.mp3'),
('Physical', 'Pop', '03:13', '2020-03-27', 8, 20, 'audio/dua_lipa/physical.mp3'),
('Houdini', 'Pop', '03:05', '2024-05-03', 8, 21, 'audio/dua_lipa/houdini.mp3'),
('Training Season', 'Pop', '03:29', '2024-05-03', 8, 21, 'audio/dua_lipa/training_season.mp3'),

-- Harry Styles songs
('Sign of the Times', 'Pop', '05:40', '2017-05-12', 9, 22, 'audio/harry_styles/sign_of_the_times.mp3'),
('Watermelon Sugar', 'Pop', '02:54', '2019-12-13', 9, 23, 'audio/harry_styles/watermelon_sugar.mp3'),
('Adore You', 'Pop', '03:27', '2019-12-13', 9, 23, 'audio/harry_styles/adore_you.mp3'),
('As It Was', 'Pop', '02:47', '2022-05-20', 9, 24, 'audio/harry_styles/as_it_was.mp3'),
('Late Night Talking', 'Pop', '02:57', '2022-05-20', 9, 24, 'audio/harry_styles/late_night_talking.mp3'),

-- Olivia Rodrigo songs
('Drivers License', 'Pop', '04:02', '2021-05-21', 10, 25, 'audio/olivia_rodrigo/drivers_license.mp3'),
('Sour', 'Pop', '02:54', '2021-05-21', 10, 25, 'audio/olivia_rodrigo/sour.mp3'),
('Good 4 U', 'Pop', '02:58', '2021-05-21', 10, 25, 'audio/olivia_rodrigo/good_4_u.mp3'),
('Vampire', 'Pop', '03:39', '2023-09-08', 10, 26, 'audio/olivia_rodrigo/vampire.mp3'),
('Bad Idea Right?', 'Pop', '03:04', '2023-09-08', 10, 26, 'audio/olivia_rodrigo/bad_idea_right.mp3'),

-- Bad Bunny songs
('La Romana', 'Reggaeton', '05:31', '2020-02-29', 11, 27, 'audio/bad_bunny/la_romana.mp3'),
('Yo Perreo Sola', 'Reggaeton', '02:52', '2020-11-27', 11, 28, 'audio/bad_bunny/yo_perreo_sola.mp3'),
('La Noche de Anoche', 'Reggaeton', '03:23', '2020-11-27', 11, 28, 'audio/bad_bunny/la_noche_de_anoche.mp3'),
('Titi Me Preguntó', 'Reggaeton', '04:03', '2022-05-06', 11, 29, 'audio/bad_bunny/titi_me_pregunto.mp3'),
('Moscow Mule', 'Reggaeton', '04:05', '2022-05-06', 11, 29, 'audio/bad_bunny/moscow_mule.mp3'),

-- Drake songs
('One Dance', 'Hip-Hop', '02:54', '2016-05-06', 12, 30, 'audio/drake/one_dance.mp3'),
('Hotline Bling', 'Hip-Hop', '04:27', '2016-05-06', 12, 30, 'audio/drake/hotline_bling.mp3'),
('God\'s Plan', 'Hip-Hop', '03:18', '2018-06-29', 12, 31, 'audio/drake/gods_plan.mp3'),
('Nice for What', 'Hip-Hop', '03:30', '2018-06-29', 12, 31, 'audio/drake/nice_for_what.mp3'),
('Way 2 Sexy', 'Hip-Hop', '04:17', '2021-09-03', 12, 32, 'audio/drake/way_2_sexy.mp3'),

-- Kanye West songs
('H.A.M.', 'Hip-Hop', '04:35', '2011-08-08', 13, 33, 'audio/kanye_west/h_a_m.mp3'),
('Dark Fantasy', 'Hip-Hop', '04:40', '2010-11-22', 13, 34, 'audio/kanye_west/dark_fantasy.mp3'),
('Runaway', 'Hip-Hop', '09:07', '2010-11-22', 13, 34, 'audio/kanye_west/runaway.mp3'),
('Famous', 'Hip-Hop', '03:16', '2016-02-14', 13, 35, 'audio/kanye_west/famous.mp3'),

-- Ariana Grande songs
('7 Rings', 'Pop', '02:58', '2019-02-08', 14, 36, 'audio/ariana_grande/7_rings.mp3'),
('Thank U, Next', 'Pop', '03:27', '2019-02-08', 14, 36, 'audio/ariana_grande/thank_u_next.mp3'),
('Positions', 'Pop', '02:52', '2020-10-30', 14, 37, 'audio/ariana_grande/positions.mp3'),
('34+35', 'Pop', '02:53', '2020-10-30', 14, 37, 'audio/ariana_grande/34_35.mp3'),
('God is a Woman', 'Pop', '03:17', '2018-08-17', 14, 38, 'audio/ariana_grande/god_is_a_woman.mp3'),

-- Justin Bieber songs
('Sorry', 'Pop', '03:20', '2015-11-13', 15, 39, 'audio/justin_bieber/sorry.mp3'),
('Love Yourself', 'Pop', '03:53', '2015-11-13', 15, 39, 'audio/justin_bieber/love_yourself.mp3'),
('What Do You Mean?', 'Pop', '03:27', '2015-11-13', 15, 39, 'audio/justin_bieber/what_do_you_mean.mp3'),
('Yummy', 'Pop', '03:30', '2020-02-14', 15, 40, 'audio/justin_bieber/yummy.mp3'),
('Peaches', 'Pop', '03:18', '2021-03-19', 15, 41, 'audio/justin_bieber/peaches.mp3'),

-- Lady Gaga songs
('Poker Face', 'Pop', '03:57', '2008-08-19', 16, 42, 'audio/lady_gaga/poker_face.mp3'),
('Bad Romance', 'Pop', '04:54', '2008-08-19', 16, 42, 'audio/lady_gaga/bad_romance.mp3'),
('Born This Way', 'Pop', '04:20', '2011-05-23', 16, 43, 'audio/lady_gaga/born_this_way.mp3'),
('Judas', 'Pop', '04:09', '2011-05-23', 16, 43, 'audio/lady_gaga/judas.mp3'),
('911', 'Pop', '02:52', '2020-05-29', 16, 44, 'audio/lady_gaga/911.mp3'),

-- Michael Bublé songs
('Home', 'Jazz', '03:45', '2011-10-24', 17, 45, 'audio/michael_buble/home.mp3'),
('It\'s Beginning to Look a Lot Like Christmas', 'Jazz', '03:26', '2011-10-24', 17, 45, 'audio/michael_buble/its_beginning_to_look.mp3'),
('Feeling Good', 'Jazz', '03:57', '2018-11-16', 17, 46, 'audio/michael_buble/feeling_good.mp3'),
('Such a Night', 'Jazz', '04:20', '2022-03-25', 17, 47, 'audio/michael_buble/such_a_night.mp3'),

-- Frank Sinatra songs
('Fly Me to the Moon', 'Jazz', '02:27', '1964-01-01', 18, 48, 'audio/frank_sinatra/fly_me_to_the_moon.mp3'),
('My Kind of Town', 'Jazz', '03:09', '1964-01-01', 18, 48, 'audio/frank_sinatra/my_kind_of_town.mp3'),
('The Way You Look Tonight', 'Jazz', '03:22', '1956-03-05', 18, 49, 'audio/frank_sinatra/the_way_you_look_tonight.mp3'),
('Come Fly with Me', 'Jazz', '03:19', '1958-01-05', 18, 50, 'audio/frank_sinatra/come_fly_with_me.mp3'),

-- Queen songs
('Bohemian Rhapsody', 'Rock', '05:55', '1975-11-21', 19, 51, 'audio/queen/bohemian_rhapsody.mp3'),
('We Will Rock You', 'Rock', '02:02', '1977-10-28', 19, 52, 'audio/queen/we_will_rock_you.mp3'),
('We Are the Champions', 'Rock', '02:59', '1977-10-28', 19, 52, 'audio/queen/we_are_the_champions.mp3'),
('Another One Bites the Dust', 'Rock', '03:36', '1980-06-30', 19, 53, 'audio/queen/another_one_bites_the_dust.mp3'),

-- The Beatles songs
('Hey Jude', 'Rock', '07:11', '1968-08-26', 20, 54, 'audio/beatles/hey_jude.mp3'),
('Let It Be', 'Rock', '03:50', '1970-03-06', 20, 54, 'audio/beatles/let_it_be.mp3'),
('Yesterday', 'Rock', '02:05', '1965-08-06', 20, 55, 'audio/beatles/yesterday.mp3'),
('Twist and Shout', 'Rock', '02:33', '1963-03-22', 20, 55, 'audio/beatles/twist_and_shout.mp3'),
('Strawberry Fields Forever', 'Rock', '04:10', '1967-02-13', 20, 56, 'audio/beatles/strawberry_fields.mp3'),

-- Pink Floyd songs
('Comfortably Numb', 'Rock', '06:23', '1979-11-30', 21, 59, 'audio/pink_floyd/comfortably_numb.mp3'),
('Wish You Were Here', 'Rock', '05:34', '1975-09-12', 21, 58, 'audio/pink_floyd/wish_you_were_here.mp3'),
('Another Brick in the Wall', 'Rock', '03:11', '1979-11-30', 21, 59, 'audio/pink_floyd/another_brick_in_the_wall.mp3'),
('Money', 'Rock', '06:22', '1973-03-01', 21, 57, 'audio/pink_floyd/money.mp3'),

-- Led Zeppelin songs
('Stairway to Heaven', 'Rock', '08:02', '1971-11-08', 22, 60, 'audio/led_zeppelin/stairway_to_heaven.mp3'),
('Kashmir', 'Rock', '08:37', '1975-02-24', 22, 61, 'audio/led_zeppelin/kashmir.mp3'),
('Whole Lotta Love', 'Rock', '05:33', '1969-10-22', 22, 60, 'audio/led_zeppelin/whole_lotta_love.mp3'),
('Immigrant Song', 'Rock', '02:26', '1970-10-05', 22, 60, 'audio/led_zeppelin/immigrant_song.mp3'),

-- AC/DC songs
('Thunderstruck', 'Rock', '04:52', '1990-04-10', 23, 65, 'audio/acdc/thunderstruck.mp3'),
('Back in Black', 'Rock', '04:15', '1980-07-25', 23, 62, 'audio/acdc/back_in_black.mp3'),
('Highway to Hell', 'Rock', '03:28', '1979-07-27', 23, 63, 'audio/acdc/highway_to_hell.mp3'),
('You Shook Me All Night Long', 'Rock', '03:30', '1980-07-25', 23, 62, 'audio/acdc/you_shook_me.mp3'),

-- Guns N' Roses songs
('Sweet Child O\' Mine', 'Rock', '05:03', '1987-07-21', 24, 66, 'audio/guns_n_roses/sweet_child_o_mine.mp3'),
('Welcome to the Jungle', 'Rock', '04:33', '1987-07-21', 24, 66, 'audio/guns_n_roses/welcome_to_the_jungle.mp3'),
('Paradise City', 'Rock', '06:46', '1987-07-21', 24, 66, 'audio/guns_n_roses/paradise_city.mp3'),
('November Rain', 'Rock', '08:57', '1991-09-17', 24, 67, 'audio/guns_n_roses/november_rain.mp3'),

-- Metallica songs
('Master of Puppets', 'Metal', '08:35', '1986-03-03', 25, 69, 'audio/metallica/master_of_puppets.mp3'),
('Battery', 'Metal', '05:12', '1986-03-03', 25, 69, 'audio/metallica/battery.mp3'),
('The Unforgiven', 'Metal', '06:27', '1991-08-12', 25, 69, 'audio/metallica/the_unforgiven.mp3'),
('Enter Sandman', 'Metal', '05:31', '1991-08-12', 25, 69, 'audio/metallica/enter_sandman.mp3'),
('For Whom the Bell Tolls', 'Metal', '05:10', '1984-07-27', 25, 70, 'audio/metallica/for_whom_the_bell_tolls.mp3'),

-- Iron Maiden songs
('The Trooper', 'Metal', '04:11', '1983-06-04', 26, 72, 'audio/iron_maiden/the_trooper.mp3'),
('Run to the Hills', 'Metal', '03:54', '1982-03-22', 26, 71, 'audio/iron_maiden/run_to_the_hills.mp3'),
('Hallowed Be Thy Name', 'Metal', '07:12', '1982-03-22', 26, 71, 'audio/iron_maiden/hallowed_be_thy_name.mp3'),
('Fear of the Dark', 'Metal', '07:18', '1992-05-11', 26, 73, 'audio/iron_maiden/fear_of_the_dark.mp3'),

-- Black Sabbath songs
('Iron Man', 'Metal', '05:56', '1970-09-18', 27, 74, 'audio/black_sabbath/iron_man.mp3'),
('War Pigs', 'Metal', '07:57', '1970-09-18', 27, 74, 'audio/black_sabbath/war_pigs.mp3'),
('Paranoid', 'Metal', '02:48', '1970-09-18', 27, 74, 'audio/black_sabbath/paranoid.mp3'),
('N.I.B.', 'Metal', '06:04', '1970-09-18', 27, 74, 'audio/black_sabbath/n_i_b.mp3'),

-- Miles Davis songs
('So What', 'Jazz', '09:22', '1959-08-17', 28, 77, 'audio/miles_davis/so_what.mp3'),
('Blue in Green', 'Jazz', '05:27', '1959-08-17', 28, 77, 'audio/miles_davis/blue_in_green.mp3'),
('Freddie Freeloader', 'Jazz', '09:46', '1959-08-17', 28, 77, 'audio/miles_davis/freddie_freeloader.mp3'),

-- John Coltrane songs
('A Love Supreme, Pt. 1: Acknowledgement', 'Jazz', '07:47', '1965-02-01', 29, 80, 'audio/john_coltrane/a_love_supreme_pt1.mp3'),
('Giant Steps', 'Jazz', '04:46', '1960-05-01', 29, 81, 'audio/john_coltrane/giant_steps.mp3'),
('Blue Train', 'Jazz', '10:43', '1957-10-01', 29, 82, 'audio/john_coltrane/blue_train.mp3'),

-- Louis Armstrong songs
('What a Wonderful World', 'Jazz', '02:19', '1967-09-01', 30, 83, 'audio/louis_armstrong/what_a_wonderful_world.mp3'),
('Hello, Dolly!', 'Jazz', '02:27', '1964-10-01', 30, 84, 'audio/louis_armstrong/hello_dolly.mp3'),
('La Vie En Rose', 'Jazz', '03:25', '1950-01-01', 30, 85, 'audio/louis_armstrong/la_vie_en_rose.mp3');

INSERT INTO PLAYLIST (Title, User_id, Created_date) VALUES 
('My Favorites', 1, '2024-01-01'),
('Pop Hits', 1, '2024-01-01'),
('Rock Classics', 2, '2024-01-01');

INSERT INTO PLAYLIST_SONG (Playlist_id, Song_id) VALUES 
(1, 1), (1, 2), (1, 3),
(2, 4), (2, 5), (2, 6), (2, 7),
(3, 151), (3, 152), (3, 153);
