(function () {
    'use strict';

    angular
        .module('carRentalApp')
        .directive('carCard', carCardDirective);

    function carCardDirective() {
        return {
            restrict: 'E',
            scope: {
                car: '=',
                isFavorite: '&',
                onToggleFavorite: '&',
                onSelect: '&'
            },
            template:
                '<article class="car-card card-fade-in">' +
                '  <div class="car-image-wrapper">' +
                '    <img ng-src="{{car.image}}" alt="{{car.name}}" class="car-image">' +
                '    <button type="button" class="favorite-btn" ng-click="onToggleFavorite({id: car.id})" ng-class="{active: isFavorite({id: car.id})}">' +
                '       <i class="fa-solid" ng-class="{\'fa-heart\': isFavorite({id: car.id}), \'fa-heart-crack\': !isFavorite({id: car.id})}"></i>' +
                '    </button>' +
                '  </div>' +
                '  <div class="car-card-body">' +
                '    <h3 class="car-name">{{car.name}}</h3>' +
                '    <p class="car-type">{{car.type}}</p>' +
                '    <div class="car-meta">' +
                '       <span><i class="fa-solid fa-user-group"></i> {{car.seats}} seats</span>' +
                '       <span><i class="fa-solid fa-gears"></i> {{car.transmission}}</span>' +
                '       <span><i class="fa-solid fa-gas-pump"></i> {{car.fuel}}</span>' +
                '    </div>' +
                '    <div class="car-price-row">' +
                '       <span class="car-price">${{car.pricePerDay}} <span>/ day</span></span>' +
                '       <button type="button" class="btn btn-primary btn-sm" ng-click="onSelect({car: car})">' +
                '           Book Now' +
                '       </button>' +
                '    </div>' +
                '  </div>' +
                '</article>'
        };
    }
})();

