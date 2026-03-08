$(document).ready(function () {
    //easy scroll
    $('.navbar-nav-footer a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate(
                {
                    scrollTop: $($(this).attr('href')).offset().top
                },
                1000,
                'linear'
                );
    });
//dots active class
    $(document).on('click', '.dots span', function (e) {
        e.preventDefault();
        if ($(this).hasClass('active')) {
            return;
        }
        $(this).parent().find('span').removeClass('active');
        $(this).addClass('active');
    });

});








