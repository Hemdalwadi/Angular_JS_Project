(function () {
    'use strict';

    angular
        .module('carRentalApp')
        .controller('HomeController', HomeController)
        .controller('CarController', CarController)
        .controller('BookingController', BookingController);

    HomeController.$inject = ['$location'];

    function HomeController($location) {
        var vm = this;

        vm.goToCars = function () {
            $location.path('/cars');
        };

        vm.goToBooking = function () {
            $location.path('/booking');
        };
    }

    CarController.$inject = ['CarService', 'FavoriteService', '$location'];

    function CarController(CarService, FavoriteService, $location) {
        var vm = this;

        vm.cars = CarService.getCars();
        vm.searchText = '';
        vm.selectedType = 'All';
        vm.types = ['All', 'SUV', 'Sedan', 'Sports'];

        vm.isFavorite = function (id) {
            return FavoriteService.isFavorite(id);
        };

        vm.toggleFavorite = function (id) {
            FavoriteService.toggleFavorite(id);
        };

        vm.filteredCars = function () {
            return vm.cars.filter(function (car) {
                var matchesType = vm.selectedType === 'All' || car.type === vm.selectedType;
                var matchesSearch = !vm.searchText ||
                    car.name.toLowerCase().indexOf(vm.searchText.toLowerCase()) !== -1 ||
                    car.type.toLowerCase().indexOf(vm.searchText.toLowerCase()) !== -1;
                return matchesType && matchesSearch;
            });
        };

        vm.selectCar = function (car) {
            // Store selected car id in query string-friendly way (hash only)
            $location.path('/booking').search({ carId: car.id });
        };
    }

    BookingController.$inject = ['$location', '$routeParams', 'CarService', 'BookingService'];

    function BookingController($location, $routeParams, CarService, BookingService) {
        var vm = this;

        vm.cars = CarService.getCars();
        vm.selectedCarId = $routeParams.carId ? parseInt($routeParams.carId, 10) : null;
        vm.booking = {
            name: '',
            email: '',
            phone: '',
            pickupDate: '',
            dropoffDate: '',
            pickupLocation: '',
            notes: '',
            carId: vm.selectedCarId
        };
        vm.submitting = false;
        vm.submitted = false;
        vm.confirmation = null;

        vm.submitBooking = function (form) {
            if (!form.$valid) {
                vm.submitted = true;
                return;
            }

            vm.submitting = true;
            vm.submitted = false;

            BookingService.createBooking(vm.booking)
                .then(function (result) {
                    vm.submitting = false;
                    vm.submitted = true;
                    vm.confirmation = {
                        customer: result.name,
                        email: result.email,
                        car: CarService.getCarById(result.carId),
                        pickupDate: result.pickupDate,
                        dropoffDate: result.dropoffDate,
                        pickupLocation: result.pickupLocation
                    };
                });
        };

        vm.backToCars = function () {
            $location.path('/cars').search({});
        };
    }
})();

