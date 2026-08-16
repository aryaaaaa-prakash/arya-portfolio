/* =====================================================
   LOADER
===================================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {

        loader.classList.add("hide");

    }, 1400);

});


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton =
    document.getElementById("menuButton");

const mobileMenu =
    document.getElementById("mobileMenu");


if (menuButton) {

    menuButton.addEventListener(
        "click",
        function () {

            mobileMenu.classList.toggle("active");

        }
    );

}


document
    .querySelectorAll(".mobile-menu a")
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                mobileMenu.classList.remove(
                    "active"
                );

            }
        );

    });


/* =====================================================
   CUSTOM CURSOR
===================================================== */

const cursorDot =
    document.querySelector(".cursor-dot");

const cursorRing =
    document.querySelector(".cursor-ring");


let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;


document.addEventListener(
    "mousemove",
    function (event) {

        mouseX = event.clientX;

        mouseY = event.clientY;

        cursorDot.style.left =
            mouseX + "px";

        cursorDot.style.top =
            mouseY + "px";

    }
);


function moveCursor() {

    ringX +=
        (mouseX - ringX) * 0.12;

    ringY +=
        (mouseY - ringY) * 0.12;

    cursorRing.style.left =
        ringX + "px";

    cursorRing.style.top =
        ringY + "px";

    requestAnimationFrame(
        moveCursor
    );

}

moveCursor();


/* =====================================================
   CURSOR HOVER
===================================================== */

document
    .querySelectorAll(
        "a, button, .project-art, .skill-box, .expertise-card"
    )
    .forEach(function (element) {

        element.addEventListener(
            "mouseenter",
            function () {

                cursorRing.style.width =
                    "50px";

                cursorRing.style.height =
                    "50px";

            }
        );


        element.addEventListener(
            "mouseleave",
            function () {

                cursorRing.style.width =
                    "28px";

                cursorRing.style.height =
                    "28px";

            }
        );

    });


/* =====================================================
   NAVBAR
===================================================== */

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    function () {

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(5,5,5,.95)";

        } else {

            navbar.style.background =
                "rgba(5,5,5,.78)";

        }

    }
);


/* =====================================================
   SMOOTH SCROLL
===================================================== */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (!target) {
                    return;
                }

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }
        );

    });