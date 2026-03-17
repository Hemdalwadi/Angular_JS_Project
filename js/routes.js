(function () {
    'use strict';

    angular
        .module('carRentalApp')
        .config(RouteConfig);

    RouteConfig.$inject = ['$routeProvider', '$locationProvider'];

    function RouteConfig($routeProvider, $locationProvider) {
        $routeProvider
            .when('/', {
                templateUrl: 'views/home.html',
                controller: 'HomeController',
                controllerAs: 'home'
            })
            .when('/cars', {
                templateUrl: 'views/cars.html',
                controller: 'CarController',
                controllerAs: 'cars'
            })
            .when('/booking', {
                templateUrl: 'views/booking.html',
                controller: 'BookingController',
                controllerAs: 'booking'
            })
            .when('/about', {
                templateUrl: 'views/about.html'
            })
            .when('/contact', {
                templateUrl: 'views/contact.html'
            })
            .otherwise({
                redirectTo: '/'
            });

        // Keep hashbang routing for file URL usage; disable HTML5 mode
        $locationProvider.html5Mode(false);
    }
})();

