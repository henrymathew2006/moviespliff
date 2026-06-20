/**
 * CineVerse Movie Service
 * Holds mock movie data and provides querying, reviews, and recommendations logic.
 */

app.service('MovieService', [function() {
    
    // Movie Database Seed Data
    var movies = [
        {
            id: 1,
            title: "Interstellar",
            year: 2014,
            genres: ["Sci-Fi", "Adventure", "Drama"],
            originalRating: 8.6,
            rating: 8.6,
            duration: 169,
            director: "Christopher Nolan",
            cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
            plot: "When Earth becomes uninhabitable, a team of explorers undertakes the most important mission in human history: traveling beyond this galaxy to discover whether mankind has a future among the stars.",
            poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
            reviews: [
                { author: "NolanFanatic", rating: 10, comment: "An absolute masterpiece of modern cinema. The organ soundtrack by Hans Zimmer is hauntingly beautiful.", date: new Date("2026-01-15") },
                { author: "SciFiGuy", rating: 8, comment: "Visually spectacular and emotionally resonant, though the physics gets a bit hand-wavy at the very end.", date: new Date("2026-02-10") }
            ]
        },
        {
            id: 2,
            title: "Inception",
            year: 2010,
            genres: ["Action", "Sci-Fi", "Adventure"],
            originalRating: 8.8,
            rating: 8.8,
            duration: 148,
            director: "Christopher Nolan",
            cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
            plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.",
            poster: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
            reviews: [
                { author: "Dreamer99", rating: 9, comment: "Mind-bending heist film. Keeps you guessing until the final spinning top frame!", date: new Date("2026-03-01") }
            ]
        },
        {
            id: 3,
            title: "The Dark Knight",
            year: 2008,
            genres: ["Action", "Crime", "Drama"],
            originalRating: 9.0,
            rating: 9.0,
            duration: 152,
            director: "Christopher Nolan",
            cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Maggie Gyllenhaal"],
            plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
            poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
            reviews: [
                { author: "GothamKnight", rating: 10, comment: "Heath Ledger's performance is legendary. Best comic book movie ever made, bar none.", date: new Date("2026-01-05") }
            ]
        },
        {
            id: 4,
            title: "Dune: Part Two",
            year: 2024,
            genres: ["Action", "Adventure", "Sci-Fi"],
            originalRating: 8.9,
            rating: 8.9,
            duration: 166,
            director: "Denis Villeneuve",
            cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler"],
            plot: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.",
            poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/Way9Dexny3w",
            reviews: [
                { author: "ArrakisSun", rating: 9, comment: "Visually stunning. Denis Villeneuve does justice to Frank Herbert's epic space saga.", date: new Date("2026-04-12") }
            ]
        },
        {
            id: 5,
            title: "Spider-Man: Across the Spider-Verse",
            year: 2023,
            genres: ["Animation", "Action", "Adventure"],
            originalRating: 8.7,
            rating: 8.7,
            duration: 140,
            director: "Joaquim Dos Santos",
            cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac", "Jake Johnson"],
            plot: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.",
            poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/g4Hbz2j0dQA",
            reviews: [
                { author: "WebSlinger", rating: 10, comment: "The animation is a work of high art. Every frame looks like a painting.", date: new Date("2026-03-20") }
            ]
        },
        {
            id: 6,
            title: "Parasite",
            year: 2019,
            genres: ["Drama", "Thriller", "Comedy"],
            originalRating: 8.6,
            rating: 8.6,
            duration: 132,
            director: "Bong Joon Ho",
            cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
            plot: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
            poster: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/5xH0HfJHsaY",
            reviews: [
                { author: "CinemaBuff", rating: 9, comment: "Deserved every Oscar it won. A perfect blend of dark comedy, social satire, and thriller.", date: new Date("2026-02-18") }
            ]
        },
        {
            id: 7,
            title: "The Matrix",
            year: 1999,
            genres: ["Action", "Sci-Fi"],
            originalRating: 8.7,
            rating: 8.7,
            duration: 136,
            director: "Lana Wachowski",
            cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
            plot: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
            poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/vKQi3bBA1y8",
            reviews: [
                { author: "NeoChosen", rating: 9, comment: "Revolutionized CGI and action choreography. Still holds up perfectly after 25+ years.", date: new Date("2026-01-22") }
            ]
        },
        {
            id: 8,
            title: "Pulp Fiction",
            year: 1994,
            genres: ["Crime", "Drama"],
            originalRating: 8.9,
            rating: 8.9,
            duration: 154,
            director: "Quentin Tarantino",
            cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"],
            plot: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
            poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY",
            reviews: [
                { author: "RoyaleWithCheese", rating: 10, comment: "The dialogue is absolutely iconic. Tarantino's style is unmatched here.", date: new Date("2026-03-11") }
            ]
        },
        {
            id: 9,
            title: "Spirited Away",
            year: 2001,
            genres: ["Animation", "Adventure", "Family"],
            originalRating: 8.6,
            rating: 8.6,
            duration: 125,
            director: "Hayao Miyazaki",
            cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Takashi Naito"],
            plot: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
            poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/ByXuk9QqQkk",
            reviews: [
                { author: "GhibliLover", rating: 10, comment: "A magical, whimsical journey that transports you to another realm. Miyazaki at his peak.", date: new Date("2026-02-14") }
            ]
        },
        {
            id: 10,
            title: "The Godfather",
            year: 1972,
            genres: ["Crime", "Drama"],
            originalRating: 9.2,
            rating: 9.2,
            duration: 175,
            director: "Francis Ford Coppola",
            cast: ["Marlon Brando", "Al Pacino", "James Caan", "Diane Keaton"],
            plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
            poster: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/UaVTIH8mujA",
            reviews: [
                { author: "DonCorleone", rating: 10, comment: "An offer you can't refuse. Incredible script, acting, and lighting.", date: new Date("2026-05-01") }
            ]
        },
        {
            id: 11,
            title: "La La Land",
            year: 2016,
            genres: ["Drama", "Romance", "Music"],
            originalRating: 8.0,
            rating: 8.0,
            duration: 128,
            director: "Damien Chazelle",
            cast: ["Ryan Gosling", "Emma Stone", "Rosemarie DeWitt", "J.K. Simmons"],
            plot: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
            poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/0pdqf4K9MB8",
            reviews: [
                { author: "JazzCat", rating: 8, comment: "Beautifully shot, wonderful music, and a bittersweet ending that hits hard.", date: new Date("2026-05-18") }
            ]
        },
        {
            id: 12,
            title: "Whiplash",
            year: 2014,
            genres: ["Drama", "Music"],
            originalRating: 8.5,
            rating: 8.5,
            duration: 106,
            director: "Damien Chazelle",
            cast: ["Miles Teller", "J.K. Simmons", "Paul Reiser", "Melissa Benoist"],
            plot: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
            poster: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/7d_jQyG8DQY",
            reviews: [
                { author: "TempoMaster", rating: 9, comment: "Intense, electrifying, and masterfully acted. Not quite my tempo!", date: new Date("2026-01-20") }
            ]
        },
        {
            id: 13,
            title: "Everything Everywhere All at Once",
            year: 2022,
            genres: ["Action", "Adventure", "Comedy", "Sci-Fi"],
            originalRating: 8.5,
            rating: 8.5,
            duration: 139,
            director: "Daniel Kwan",
            cast: ["Michelle Yeoh", "Stephanie Hsu", "Ke Huy Quan", "Jamie Lee Curtis"],
            plot: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
            poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/wxN1T1uxQ2g",
            reviews: [
                { author: "BagelBeliever", rating: 9, comment: "Hilarious, heartwarming, bizarre, and profoundly philosophical. Michelle Yeoh is superb.", date: new Date("2026-04-05") }
            ]
        },
        {
            id: 14,
            title: "The Shawshank Redemption",
            year: 1994,
            genres: ["Drama"],
            originalRating: 9.3,
            rating: 9.3,
            duration: 142,
            director: "Frank Darabont",
            cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
            plot: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.",
            poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/PLl99DlL6b4",
            reviews: [
                { author: "HopeIsGood", rating: 10, comment: "An inspiring tale of hope, patience, and friendship. Truly the highest rated film for a reason.", date: new Date("2026-06-01") }
            ]
        },
        {
            id: 15,
            title: "Gladiator",
            year: 2000,
            genres: ["Action", "Adventure", "Drama"],
            originalRating: 8.5,
            rating: 8.5,
            duration: 155,
            director: "Ridley Scott",
            cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen", "Oliver Reed"],
            plot: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
            poster: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&auto=format&fit=crop&q=80",
            backdrop: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=1200&auto=format&fit=crop&q=80",
            trailer: "https://www.youtube.com/embed/P5ieIbInFpg",
            reviews: [
                { author: "RomanSoldier", rating: 9, comment: "Are you not entertained? Russel Crowe's best performance and epic battle scenes.", date: new Date("2026-02-28") }
            ]
        }
    ];

    // Upcoming Mock Releases
    var upcoming = [
        {
            id: 101,
            title: "Nebula Odyssey",
            releaseDate: "December 2026",
            genres: ["Sci-Fi", "Adventure"],
            poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
            description: "A crew of interstellar explorers seek a mysterious energy signature at the edge of the known universe, uncovering an ancient cosmic threat."
        },
        {
            id: 102,
            title: "Codebreaker",
            releaseDate: "November 2026",
            genres: ["Action", "Thriller"],
            poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
            description: "An elite cybersecurity agent becomes the target of a high-tech espionage group after unlocking a decryptor that controls global infrastructure."
        },
        {
            id: 103,
            title: "Shadows in the Mist",
            releaseDate: "October 2026",
            genres: ["Drama", "Thriller"],
            poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop&q=80",
            description: "A reclusive detective is pulled out of retirement when a cold case from his past resurfaces in a remote, fog-shrouded mountain village."
        },
        {
            id: 104,
            title: "The Beat of Time",
            releaseDate: "September 2026",
            genres: ["Romance", "Music"],
            poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
            description: "Two aspiring musicians find their paths crossing in Vienna, only to discover their artistic visions and personal relationships are in constant syncopation."
        }
    ];

    return {
        // Retrieve all movies
        getMovies: function() {
            return movies;
        },
        
        // Find movie by ID
        getMovieById: function(id) {
            var numericId = parseInt(id, 10);
            return movies.find(function(m) {
                return m.id === numericId;
            });
        },
        
        // Add a user review and recalculate average rating
        addReview: function(movieId, review) {
            var movie = this.getMovieById(movieId);
            if (movie) {
                // Ensure date is set
                review.date = review.date || new Date();
                // Add to list
                movie.reviews.push(review);
                
                // Recalculate average rating
                // Calculate based on original base rating + all reviews
                var total = movie.originalRating;
                movie.reviews.forEach(function(r) {
                    total += r.rating;
                });
                
                var avg = total / (movie.reviews.length + 1);
                movie.rating = parseFloat(avg.toFixed(1));
                return true;
            }
            return false;
        },
        
        // Get popular movies (sorted by rating descending)
        getPopularMovies: function() {
            // Return copy sorted by rating
            return movies.slice().sort(function(a, b) {
                return b.rating - a.rating;
            }).slice(0, 6);
        },
        
        // Get list of upcoming releases
        getUpcomingMovies: function() {
            return upcoming;
        },
        
        // Get similar movies based on shared genres (excluding current movie)
        getSimilarMovies: function(movie) {
            if (!movie) return [];
            return movies.filter(function(m) {
                if (m.id === movie.id) return false;
                // Check if shares any genre
                return m.genres.some(function(g) {
                    return movie.genres.includes(g);
                });
            }).slice(0, 4);
        },
        
        // Get movie recommendations based on watchlist genres
        getRecommendations: function(watchlistMovieIds) {
            if (!watchlistMovieIds || watchlistMovieIds.length === 0) {
                // Return popular movies if watchlist is empty
                return this.getPopularMovies().slice(0, 4);
            }
            
            // 1. Get watchlist movies objects
            var watchlistMovies = movies.filter(function(m) {
                return watchlistMovieIds.includes(m.id);
            });
            
            // 2. Count frequencies of genres in watchlist
            var genreCounts = {};
            watchlistMovies.forEach(function(m) {
                m.genres.forEach(function(g) {
                    genreCounts[g] = (genreCounts[g] || 0) + 1;
                });
            });
            
            // 3. Score all other movies not in watchlist
            var recommendations = movies.filter(function(m) {
                return !watchlistMovieIds.includes(m.id);
            }).map(function(m) {
                var score = 0;
                m.genres.forEach(function(g) {
                    if (genreCounts[g]) {
                        score += genreCounts[g];
                    }
                });
                return {
                    movie: m,
                    score: score
                };
            });
            
            // 4. Sort recommendations by score (descending), then by rating (descending)
            recommendations.sort(function(a, b) {
                if (b.score !== a.score) {
                    return b.score - a.score;
                }
                return b.movie.rating - a.movie.rating;
            });
            
            // 5. Extract movie objects and limit to 4
            return recommendations.map(function(r) {
                return r.movie;
            }).slice(0, 4);
        }
    };
}]);
