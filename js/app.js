/**
 * CineVerse AngularJS Application Configuration
 */

var app = angular.module('movieApp', ['ngRoute']);

app.config(['$routeProvider', '$sceDelegateProvider', function($routeProvider, $sceDelegateProvider) {
    
    // Define application routes
    $routeProvider
        .when('/movies', {
            templateUrl: 'views/movies-list.html',
            controller: 'MainController'
        })
        .when('/movies/:id', {
            templateUrl: 'views/movie-detail.html',
            controller: 'MovieDetailController'
        })
        .when('/watchlist', {
            templateUrl: 'views/watchlist.html',
            controller: 'WatchlistController'
        })
        .when('/search', {
            templateUrl: 'views/search.html',
            controller: 'SearchController'
        })
        .otherwise({
            redirectTo: '/movies'
        });

    // Whitelist YouTube URL for embedding trailers in iframe
    $sceDelegateProvider.resourceUrlWhitelist([
        'self',
        'https://www.youtube.com/embed/**'
    ]);
}]);

// Global helper for setting active states in navigation header
app.run(['$rootScope', '$location', function($rootScope, $location) {
    $rootScope.isActive = function(path) {
        return $location.path().indexOf(path) === 0;
    };
}]);
