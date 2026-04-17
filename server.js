$(document).ready(function () {

    // Smooth scroll
    $(".nav-links a").click(function (e) {
        e.preventDefault();

        let target = $(this).attr("href");

        $("html, body").animate({
            scrollTop: $(target).offset().top - 60
        }, 800);
    });

    // Hero button
    $("#startBtn").click(function () {
        alert("Welcome! 🚀");
    });

    // Contact button
    $("#contactBtn").click(function () {
        alert("Message Sent ✅");
    });

    // Fade-in services on scroll
    $(window).scroll(function () {
        $(".service-box").each(function () {
            let position = $(this).offset().top;
            let scrollTop = $(window).scrollTop();
            let windowHeight = $(window).height();

            if (scrollTop + windowHeight > position + 50) {
                $(this).animate({ opacity: 1 }, 800);
            }
        });
    });

    // Navbar color change
    $(window).scroll(function () {
        if ($(window).scrollTop() > 50) {
            $(".navbar").css("background", "#333");
        } else {
            $(".navbar").css("background", "transparent");
        }
    });

});

$(document).ready(function () {

    // Smooth scroll
    $(".nav-links a").click(function (e) {
        e.preventDefault();

        let target = $(this).attr("href");

        $("html, body").animate({
            scrollTop: $(target).offset().top - 50
        }, 800);
    });

    // Button click alert
    $(".btn").click(function () {
        alert("Welcome! Let's get started 🚀");
    });

});