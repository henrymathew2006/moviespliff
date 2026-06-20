/**
 * CineVerse Custom AngularJS Filters
 */

// Filter to convert 1-10 scale rating into FontAwesome star class arrays (5-star scale)
app.filter('stars', function() {
    return function(rating) {
        if (rating === undefined || rating === null) {
            rating = 0;
        }
        var stars = [];
        var r = rating / 2; // Scale down 10-point system to 5 stars
        var fullStars = Math.floor(r);
        var halfStar = (r % 1 >= 0.3 && r % 1 < 0.8) ? 1 : 0;
        
        // If fraction is 0.8 or higher, round up to a full star
        if (r % 1 >= 0.8) {
            fullStars++;
        }
        
        // Fill full stars
        for (var i = 0; i < fullStars && i < 5; i++) {
            stars.push('fa-solid fa-star text-warning');
        }
        
        // Fill half star if exists
        if (halfStar && stars.length < 5) {
            stars.push('fa-solid fa-star-half-stroke text-warning');
        }
        
        // Fill empty stars
        var emptyStars = 5 - stars.length;
        for (var j = 0; j < emptyStars; j++) {
            stars.push('fa-regular fa-star text-muted');
        }
        
        return stars;
    };
});

// Filter to format runtime minutes as 'Xh Ym'
app.filter('duration', function() {
    return function(minutes) {
        if (!minutes || isNaN(minutes)) return 'N/A';
        var hrs = Math.floor(minutes / 60);
        var mins = minutes % 60;
        
        if (hrs === 0) {
            return mins + 'm';
        }
        return hrs + 'h ' + (mins > 0 ? mins + 'm' : '');
    };
});
