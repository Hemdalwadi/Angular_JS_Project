(function () {
    'use strict';

    angular
        .module('carRentalApp')
        .service('CarService', CarService)
        .service('BookingService', BookingService)
        .service('FavoriteService', FavoriteService);

    function CarService() {
        var cars = [
            {
                id: 1,
                name: 'Mercedes-Benz S-Class',
                type: 'Sedan',
                pricePerDay: 220,
                seats: 5,
                transmission: 'Automatic',
                fuel: 'Petrol',
                image: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=900'
            },
            {
                id: 2,
                name: 'Range Rover Vogue',
                type: 'SUV',
                pricePerDay: 260,
                seats: 7,
                transmission: 'Automatic',
                fuel: 'Diesel',
                image: 'https://images.pexels.com/photos/919073/pexels-photo-919073.jpeg?auto=compress&cs=tinysrgb&w=900'
            },
            {
                id: 3,
                name: 'Porsche 911 Carrera',
                type: 'Sports',
                pricePerDay: 320,
                seats: 4,
                transmission: 'Automatic',
                fuel: 'Petrol',
                image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=900'
            },
            {
                id: 4,
                name: 'BMW X7',
                type: 'SUV',
                pricePerDay: 240,
                seats: 7,
                transmission: 'Automatic',
                fuel: 'Diesel',
                image: 'https://images.pexels.com/photos/1402781/pexels-photo-1402781.jpeg?auto=compress&cs=tinysrgb&w=900'
            },
            {
                id: 5,
                name: 'Audi A8',
                type: 'Sedan',
                pricePerDay: 210,
                seats: 5,
                transmission: 'Automatic',
                fuel: 'Hybrid',
                image: 'https://images.pexels.com/photos/2100199/pexels-photo-2100199.jpeg?auto=compress&cs=tinysrgb&w=900'
            },
            {
                id: 6,
                name: 'Lamborghini Huracán',
                type: 'Sports',
                pricePerDay: 450,
                seats: 2,
                transmission: 'Automatic',
                fuel: 'Petrol',
                image: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=900'
            }
        ];

        this.getCars = function () {
            return cars;
        };

        this.getCarById = function (id) {
            return cars.find(function (c) { return c.id === id; }) || null;
        };
    }

    BookingService.$inject = ['$q', '$timeout'];

    function BookingService($q, $timeout) {
        var lastBooking = null;

        this.createBooking = function (bookingData) {
            var deferred = $q.defer();

            // Simulate async booking creation
            $timeout(function () {
                lastBooking = angular.copy(bookingData);
                deferred.resolve(lastBooking);
            }, 600);

            return deferred.promise;
        };

        this.getLastBooking = function () {
            return lastBooking;
        };
    }

    FavoriteService.$inject = ['$window'];

    function FavoriteService($window) {
        var STORAGE_KEY = 'luxride_favorites';

        function readFavorites() {
            try {
                var raw = $window.localStorage.getItem(STORAGE_KEY);
                return raw ? JSON.parse(raw) : [];
            } catch (e) {
                return [];
            }
        }

        function saveFavorites(list) {
            try {
                $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            } catch (e) {
                // ignore
            }
        }

        this.getFavorites = function () {
            return readFavorites();
        };

        this.isFavorite = function (carId) {
            return readFavorites().indexOf(carId) !== -1;
        };

        this.toggleFavorite = function (carId) {
            var current = readFavorites();
            var index = current.indexOf(carId);
            if (index === -1) {
                current.push(carId);
            } else {
                current.splice(index, 1);
            }
            saveFavorites(current);
            return current;
        };
    }
})();

