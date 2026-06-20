/**
 * CineVerse Search & Filter Controller
 */

app.controller('SearchController', ['$scope', 'MovieService', 'WatchlistService', function($scope, MovieService, WatchlistService) {
    
    $scope.movies = MovieService.getMovies();
    
    // Search Criteria Bindings
    $scope.searchQuery = '';
    $scope.selectedGenre = 'All';
    $scope.selectedYear = 'All';
    $scope.sortBy = '-rating'; // Default sort by highest rating
    
    // Extract unique genres for dropdown
    var genresSet = new Set();
    $scope.movies.forEach(function(movie) {
        movie.genres.forEach(function(genre) {
            genresSet.add(genre);
        });
    });
    $scope.genres = ['All'].concat(Array.from(genresSet));
    
    // Extract unique years for dropdown
    var yearsSet = new Set();
    $scope.movies.forEach(function(movie) {
        yearsSet.add(movie.year);
    });
    $scope.years = ['All'].concat(Array.from(yearsSet).sort(function(a, b) {
        return b - a; // Descending order
    }));
    
    // Custom filter function combining text query, genre, and year
    $scope.movieSearchFilter = function(movie) {
        
        // 1. Text Search (title, director, actor) - Case-insensitive
        if ($scope.searchQuery && $scope.searchQuery.trim() !== '') {
            var q = $scope.searchQuery.toLowerCase();
            
            var matchTitle = movie.title.toLowerCase().indexOf(q) !== -1;
            var matchDirector = movie.director.toLowerCase().indexOf(q) !== -1;
            var matchCast = movie.cast.some(function(actor) {
                return actor.toLowerCase().indexOf(q) !== -1;
            });
            
            if (!matchTitle && !matchDirector && !matchCast) {
                return false;
            }
        }
        
        // 2. Genre Dropdown Filter
        if ($scope.selectedGenre && $scope.selectedGenre !== 'All') {
            if (movie.genres.indexOf($scope.selectedGenre) === -1) {
                return false;
            }
        }
        
        // 3. Year Dropdown Filter
        if ($scope.selectedYear && $scope.selectedYear !== 'All') {
            var numericYear = parseInt($scope.selectedYear, 10);
            if (movie.year !== numericYear) {
                return false;
            }
        }
        
        return true;
    };
    
    // Clear all filters
    $scope.resetFilters = function() {
        $scope.searchQuery = '';
        $scope.selectedGenre = 'All';
        $scope.selectedYear = 'All';
        $scope.sortBy = '-rating';
    };
    
    // Watchlist functions
    $scope.isInWatchlist = function(movieId) {
        return WatchlistService.isInWatchlist(movieId);
    };
    
    $scope.toggleWatchlist = function(movie, $event) {
        if ($event) {
            $event.stopPropagation();
            $event.preventDefault();
        }
        
        if (WatchlistService.isInWatchlist(movie.id)) {
            WatchlistService.removeFromWatchlist(movie.id);
        } else {
            WatchlistService.addToWatchlist(movie.id);
        }
    };
}]);
