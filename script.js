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
   NEURAL PARTICLE FIELD — lightweight, responsive canvas
===================================================== */
(function () {
    const canvas = document.getElementById("neuralCanvas");
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const points = [];
    const pointer = { x: -1000, y: -1000 };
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
        points.length = 0;
        const count = Math.min(74, Math.max(28, Math.round(width * height / 19000)));
        for (let i = 0; i < count; i++) {
            points.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - .5) * .12,
                vy: (Math.random() - .5) * .12,
                radius: Math.random() * 1.25 + .55
            });
        }
    }

    function draw(timestamp) {
        if (document.hidden) {
            frame = requestAnimationFrame(draw);
            return;
        }
        if (timestamp - lastFrame < 32) {
            frame = requestAnimationFrame(draw);
            return;
        }
        lastFrame = timestamp;
        context.clearRect(0, 0, width, height);
        const maxDistance = Math.min(150, Math.max(105, width * .12));

        points.forEach((point, index) => {
            if (!reducedMotion) {
                point.x += point.vx;
                point.y += point.vy;
                if (point.x < -10 || point.x > width + 10) point.vx *= -1;
                if (point.y < -10 || point.y > height + 10) point.vy *= -1;
            }
            if (finePointer) {
                const dx = point.x - pointer.x;
                const dy = point.y - pointer.y;
                const distance = Math.hypot(dx, dy);
                if (distance < 105 && distance > 0) {
                    point.x += dx / distance * .12;
                    point.y += dy / distance * .12;
                }
            }
            context.beginPath();
            context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(211,183,126,.62)";
            context.fill();

            for (let j = index + 1; j < points.length; j++) {
                const other = points[j];
                const distance = Math.hypot(point.x - other.x, point.y - other.y);
                if (distance < maxDistance) {
                    context.beginPath();
                    context.moveTo(point.x, point.y);
                    context.lineTo(other.x, other.y);
                    context.strokeStyle = "rgba(185,154,97," + ((1 - distance / maxDistance) * .15) + ")";
                    context.lineWidth = .65;
                    context.stroke();
                }
            }
        });
        frame = requestAnimationFrame(draw);
    }

    if (finePointer) {
        window.addEventListener("pointermove", function (event) {
            pointer.x = event.clientX;
            pointer.y = event.clientY;
        }, { passive: true });
        window.addEventListener("pointerleave", function () {
            pointer.x = -1000;
            pointer.y = -1000;
        });
    }
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden && !frame) frame = requestAnimationFrame(draw);
    });
    resize();
    frame = requestAnimationFrame(draw);
})();
