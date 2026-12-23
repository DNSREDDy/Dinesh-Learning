$(document).ready(function () {
    var $slider = $('.slider');
    var $progressFill = $('.progress-bar-fill');
    var totalSlides = $slider.children().length;
    var $sliderSection = $('.slick-progress-cust');

    var slidesCount;
    var sliderCounter = document.createElement('div');
    sliderCounter.classList.add('slider__counter');

    var updateSliderCounter = function (slick, currentIndex) {
        currentSlide = slick.slickCurrentSlide() + 1;
        slidesCount = slick.slideCount;
        $(sliderCounter).text(currentSlide + '/' + slidesCount)
    };
    $slider.on('afterChange', function (event, slick, currentSlide) {
        updateSliderCounter(slick, currentSlide);
    });


    $slider.on('init', function (event, slick) {
        $slider.append(sliderCounter);
        updateSliderCounter(slick);
    });

    $slider.on('init reInit afterChange', function (event, slick, currentSlide) {
        var index = (currentSlide || 0) + 1;
        var percentage = (index / totalSlides) * 100;
        $progressFill.css('width', percentage + '%');

        if (currentSlide === 1) {
            // Second slide (0-based index)
            if (window.SitefinityApp?.showIndiaTooltipAndFlag) {
                SitefinityApp.showIndiaTooltipAndFlag();
            }
        } else {
            if (window.SitefinityApp?.hideIndiaTooltipAndFlag) {
                SitefinityApp.hideIndiaTooltipAndFlag();
            }
        }

    });

    $slider.slick({
        arrows: true,
        adaptiveHeight: true,
        infinite: false,
        // autoplay: true,
        // autoplaySpeed: 3000
    });

    // Sticky arrows only when slider is in view
    function checkSliderInView() {
        var win = $(window);
        var scrollTop = win.scrollTop();
        var winHeight = win.height();
        var sliderTop = $sliderSection.offset().top + ($sliderSection.outerHeight() * 0.3);
        var sliderBottom = $sliderSection.offset().top + $sliderSection.outerHeight() - ($sliderSection.outerHeight() * 0.3);

        // Arrows fixed only when in the middle 40% of the slider section
        if ((scrollTop + winHeight > sliderTop) && (scrollTop < sliderBottom)) {
            $sliderSection.addClass('arrows-fixed');
        } else {
            $sliderSection.removeClass('arrows-fixed');
        }
    }

    $(window).on('scroll resize', checkSliderInView);
    checkSliderInView();
});