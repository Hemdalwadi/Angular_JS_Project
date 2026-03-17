// Main AngularJS application module
(function () {
    'use strict';

    angular
        .module('carRentalApp', ['ngRoute'])
        .controller('MainController', MainController);

    MainController.$inject = ['$location', '$window'];

    function MainController($location, $window) {
        var vm = this;

        vm.mobileNavOpen = false;
        vm.toggleMobileNav = toggleMobileNav;
        vm.closeMobileNav = closeMobileNav;
        vm.currentYear = new Date().getFullYear();
        vm.isActive = isActive;

        function isActive(path) {
            return $location.path() === path;
        }

        function toggleMobileNav() {
            vm.mobileNavOpen = !vm.mobileNavOpen;
        }

        function closeMobileNav() {
            vm.mobileNavOpen = false;
            // Smooth scroll to top when closing menu and navigating
            $window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
})();

