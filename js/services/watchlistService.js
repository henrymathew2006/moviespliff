/**
 * CineVerse Watchlist Service
 * Manages the movie watchlist state and provides persistence using localStorage.
 */

app.service('WatchlistService', ['$window', function($window) {
    var STORAGE_KEY = 'cineverse_watchlist';
    
    // Load from LocalStorage
    var loadWatchlist = function() {
        var rawData = $window.localStorage.getItem(STORAGE_KEY);
        if (rawData) {
            try {
                return JSON.parse(rawData);
            } catch(e) {
                console.error("Error parsing watchlist data", e);
                return [];
            }
        }
        return [];
    };
    
    // Save to LocalStorage
    var saveWatchlist = function(watchlist) {
        $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    };
    
    return {
        // Get full watchlist items
        getWatchlist: function() {
            return loadWatchlist();
        },
        
        // Add a movie to watchlist (default: unwatched)
        addToWatchlist: function(movieId) {
            var watchlist = loadWatchlist();
            var id = parseInt(movieId, 10);
            
            // Check if already exists
            var exists = watchlist.some(function(item) {
                return item.id === id;
            });
            
            if (!exists) {
                watchlist.push({
                    id: id,
                    watched: false,
                    addedAt: new Date()
                });
                saveWatchlist(watchlist);
                return true;
            }
            return false;
        },
        
        // Remove a movie from watchlist
        removeFromWatchlist: function(movieId) {
            var watchlist = loadWatchlist();
            var id = parseInt(movieId, 10);
            
            var updated = watchlist.filter(function(item) {
                return item.id !== id;
            });
            
            if (watchlist.length !== updated.length) {
                saveWatchlist(updated);
                return true;
            }
            return false;
        },
        
        // Check if movie is in watchlist
        isInWatchlist: function(movieId) {
            var watchlist = loadWatchlist();
            var id = parseInt(movieId, 10);
            return watchlist.some(function(item) {
                return item.id === id;
            });
        },
        
        // Toggle the watched/unwatched status
        toggleWatched: function(movieId) {
            var watchlist = loadWatchlist();
            var id = parseInt(movieId, 10);
            
            var item = watchlist.find(function(item) {
                return item.id === id;
            });
            
            if (item) {
                item.watched = !item.watched;
                saveWatchlist(watchlist);
                return true;
            }
            return false;
        },
        
        // Get list of movie IDs in watchlist
        getWatchlistMovieIds: function() {
            var watchlist = loadWatchlist();
            return watchlist.map(function(item) {
                return item.id;
            });
        }
    };
}]);
