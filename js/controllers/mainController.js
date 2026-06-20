/**
 * CineVerse Main Dashboard Controller
 */

app.controller('MainController', ['$scope', 'MovieService', 'WatchlistService', function($scope, MovieService, WatchlistService) {
    
    // Fetch all movies, popular movies, and upcoming movies
    $scope.movies = MovieService.getMovies();
    $scope.popularMovies = MovieService.getPopularMovies();
    $scope.upcomingMovies = MovieService.getUpcomingMovies();
    
    // Featured movie for spotlight hero section (usually highest rated or specific choice)
    // We will pick "Interstellar" (id: 1) as our featured choice
    $scope.featuredMovie = MovieService.getMovieById(1);

    // Extract all unique genres for filtering tab
    var allGenres = [];
    $scope.movies.forEach(function(movie) {
        movie.genres.forEach(function(genre) {
            if (allGenres.indexOf(genre) === -1) {
                allGenres.push(genre);
            }
        });
    });
    $scope.genres = ['All'].concat(allGenres);
    $scope.activeGenre = 'All';

    // Set active tab genre
    $scope.selectGenre = function(genre) {
        $scope.activeGenre = genre;
    };

    // Filter callback to check if movie fits selected genre
    $scope.genreFilter = function(movie) {
        if ($scope.activeGenre === 'All') {
            return true;
        }
        return movie.genres.indexOf($scope.activeGenre) !== -1;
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
