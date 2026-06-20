/**
 * CineVerse Movie Details Controller
 */

app.controller('MovieDetailController', ['$scope', '$routeParams', '$sce', 'MovieService', 'WatchlistService', function($scope, $routeParams, $sce, MovieService, WatchlistService) {
    
    var movieId = parseInt($routeParams.id, 10);
    $scope.movie = MovieService.getMovieById(movieId);
    
    if ($scope.movie) {
        // Trust the YouTube trailer URL for iframe src
        $scope.trustedTrailerUrl = $sce.trustAsResourceUrl($scope.movie.trailer);
        
        // Fetch similar movies based on shared genres
        $scope.similarMovies = MovieService.getSimilarMovies($scope.movie);
    }
    
    // Watchlist functions
    $scope.isInWatchlist = function() {
        return $scope.movie ? WatchlistService.isInWatchlist($scope.movie.id) : false;
    };
    
    $scope.toggleWatchlist = function() {
        if ($scope.movie) {
            if (WatchlistService.isInWatchlist($scope.movie.id)) {
                WatchlistService.removeFromWatchlist($scope.movie.id);
            } else {
                WatchlistService.addToWatchlist($scope.movie.id);
            }
        }
    };
    
    // New Review Initial State
    $scope.newReview = {
        author: '',
        rating: 10,
        comment: ''
    };
    
    // Interactive Rating selection helper (for star selector)
    $scope.setFormRating = function(value) {
        $scope.newReview.rating = value;
    };

    // Calculate rating statistics breakdown
    $scope.calculateStats = function() {
        if (!$scope.movie || !$scope.movie.reviews) return;
        
        var total = $scope.movie.reviews.length;
        var breakdown = {
            fiveStar: 0, // Rating 9-10
            fourStar: 0, // Rating 7-8
            threeStar: 0, // Rating 5-6
            twoStar: 0,  // Rating 3-4
            oneStar: 0   // Rating 1-2
        };
        
        $scope.movie.reviews.forEach(function(rev) {
            var r = rev.rating;
            if (r >= 9) breakdown.fiveStar++;
            else if (r >= 7) breakdown.fourStar++;
            else if (r >= 5) breakdown.threeStar++;
            else if (r >= 3) breakdown.twoStar++;
            else breakdown.oneStar++;
        });
        
        $scope.ratingStats = {
            fiveStarPct: total ? Math.round((breakdown.fiveStar / total) * 100) : 0,
            fourStarPct: total ? Math.round((breakdown.fourStar / total) * 100) : 0,
            threeStarPct: total ? Math.round((breakdown.threeStar / total) * 100) : 0,
            twoStarPct: total ? Math.round((breakdown.twoStar / total) * 100) : 0,
            oneStarPct: total ? Math.round((breakdown.oneStar / total) * 100) : 0,
            totalReviews: total
        };
    };
    
    // Initialize stats
    $scope.calculateStats();
    
    // Submit review form
    $scope.submitReview = function(isValid) {
        if (isValid && $scope.movie) {
            // Add review
            var reviewToSave = {
                author: $scope.newReview.author,
                rating: parseInt($scope.newReview.rating, 10),
                comment: $scope.newReview.comment,
                date: new Date()
            };
            
            MovieService.addReview($scope.movie.id, reviewToSave);
            
            // Reset form input values
            $scope.newReview = {
                author: '',
                rating: 10,
                comment: ''
            };
            
            // Recalculate stats breakdown
            $scope.calculateStats();
            
            // Reset validation states of the form
            if ($scope.reviewForm) {
                $scope.reviewForm.$setPristine();
                $scope.reviewForm.$setUntouched();
            }
        }
    };
}]);
