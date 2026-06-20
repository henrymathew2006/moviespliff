/**
 * CineVerse Watchlist Controller
 */

app.controller('WatchlistController', ['$scope', 'MovieService', 'WatchlistService', function($scope, MovieService, WatchlistService) {
    
    // Load watchlist details and Recommendations
    $scope.loadWatchlist = function() {
        var watchlistItems = WatchlistService.getWatchlist();
        var watchlistIds = WatchlistService.getWatchlistMovieIds();
        
        $scope.watchlist = [];
        
        watchlistItems.forEach(function(item) {
            var movie = MovieService.getMovieById(item.id);
            if (movie) {
                $scope.watchlist.push({
                    movie: movie,
                    watched: item.watched,
                    addedAt: item.addedAt
                });
            }
        });
        
        // Get recommendations based on current watchlist content
        $scope.recommendations = MovieService.getRecommendations(watchlistIds);
    };
    
    // Toggle watched/unwatched status of watchlist item
    $scope.toggleWatched = function(movieId, $event) {
        if ($event) {
            $event.stopPropagation();
            $event.preventDefault();
        }
        WatchlistService.toggleWatched(movieId);
        $scope.loadWatchlist();
    };
    
    // Remove movie from watchlist
    $scope.removeFromWatchlist = function(movieId, $event) {
        if ($event) {
            $event.stopPropagation();
            $event.preventDefault();
        }
        WatchlistService.removeFromWatchlist(movieId);
        $scope.loadWatchlist();
    };
    
    // Check if in watchlist (for recommendation cards add/remove)
    $scope.isInWatchlist = function(movieId) {
        return WatchlistService.isInWatchlist(movieId);
    };
    
    // Toggle watchlist for recommendation cards
    $scope.toggleRecommendationWatchlist = function(movie, $event) {
        if ($event) {
            $event.stopPropagation();
            $event.preventDefault();
        }
        
        if (WatchlistService.isInWatchlist(movie.id)) {
            WatchlistService.removeFromWatchlist(movie.id);
        } else {
            WatchlistService.addToWatchlist(movie.id);
        }
        $scope.loadWatchlist();
    };
    
    // Initial data load
    $scope.loadWatchlist();
}]);
