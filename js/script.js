/*  owl carousal plugin */
$(document).ready(function() {
              var owl = $('.owl-carousel');
              owl.owlCarousel({
                stagePadding: 50,
                margin: 10,
                nav: true,
                loop: true,
                responsive: {
                  0: {
                    items: 1
                  },
                  700: {
                    items: 2
                  },
                 
                }
              })
            })





