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

/* =====================================================
   DEEP SPACE STARFIELD — lightweight, responsive canvas
===================================================== */
(function () {
    const canvas = document.getElementById("neuralCanvas");
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;

    function resize() {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        stars.length = 0;
        const count = Math.min(110, Math.max(42, Math.round(width * height / 13500)));
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                drift: (Math.random() - .5) * .09,
                radius: Math.random() * 1.15 + .35,
                phase: Math.random() * Math.PI * 2,
                twinkle: Math.random() * .35 + .65
            });
        }
    }

    function draw(timestamp) {
        if (document.hidden) {
            frame = requestAnimationFrame(draw);
            return;
        }
        if (timestamp - lastFrame < 40) {
            frame = requestAnimationFrame(draw);
            return;
        }
        lastFrame = timestamp;
        context.clearRect(0, 0, width, height);

        stars.forEach((star, index) => {
            if (!reducedMotion) {
                star.x += star.drift;
                star.phase += .006;
                if (star.x < -4) star.x = width + 4;
                if (star.x > width + 4) star.x = -4;
            }
            const alpha = star.twinkle * (.72 + Math.sin(star.phase) * .22);
            context.beginPath();
            context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(232,216,190," + alpha + ")";
            context.fill();

            // A few faint constellation links add depth without turning
            // the starfield back into a dense neural-network graphic.
            for (let j = index + 1; j < Math.min(index + 5, stars.length); j++) {
                const other = stars[j];
                const distance = Math.hypot(star.x - other.x, star.y - other.y);
                if (distance < 105 && (index + j) % 4 === 0) {
                    context.beginPath();
                    context.moveTo(star.x, star.y);
                    context.lineTo(other.x, other.y);
                    context.strokeStyle = "rgba(198,181,151," + ((1 - distance / 105) * .055) + ")";
                    context.lineWidth = .55;
                    context.stroke();
                }
            }
        });
        frame = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden && !frame) frame = requestAnimationFrame(draw);
    });
    resize();
    frame = requestAnimationFrame(draw);
})();
