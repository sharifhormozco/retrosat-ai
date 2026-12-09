/* نوار بالای صفحه که درکل سایت اسکرول میشود */

const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav a");

const navObserver = new IntersectionObserver(
    (entries) => {
        const visibleSections = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
                (a, b) =>
                    b.intersectionRatio - a.intersectionRatio
            );

        if (!visibleSections.length) return;

        const activeSection = visibleSections[0].target;

        navLinks.forEach((link) => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${activeSection.id}`
            );
        });
    },
    {
        rootMargin: "-90px 0px -45% 0px",
        threshold: [0.15, 0.3, 0.5, 0.7],
    }
);

sections.forEach((section) => {
    navObserver.observe(section);
});
/* ******************************************************************************************************************************** */
/* انیمشن صفحه اول */

const hero =
    document.querySelector(".hero");

const comparisonButton =
    document.querySelector(".comparison-button");

let isDragging = false;

hero.style.setProperty(
    "--compare-position",
    "50%"
);


let autoAnimation = true;
let animationDirection = 1;
let animationPosition = 50;
let lastAnimationTime = performance.now();

let heroVisible = false;
let animationFrameId = null;

function animateComparison(currentTime) {

    if (!heroVisible || document.hidden) return;

    if (autoAnimation && !isDragging) {

        const delta = currentTime - lastAnimationTime;

        lastAnimationTime = currentTime;

        animationPosition += animationDirection * delta * 0.018;

        if (animationPosition >= 88) {
            animationPosition = 88;
            animationDirection = -1;
        }

        if (animationPosition <= 12) {
            animationPosition = 12;
            animationDirection = 1;
        }

        hero.style.setProperty(
            "--compare-position",
            animationPosition + "%"
        );

        comparisonButton.setAttribute(
            "aria-valuenow",
            Math.round(animationPosition)
        );

    } else {
        lastAnimationTime = currentTime;
    }

    animationFrameId = requestAnimationFrame(animateComparison);
}

const heroObserver = new IntersectionObserver((entries) => {

    heroVisible = entries[0].isIntersecting;

    if (heroVisible && !document.hidden) {

        lastAnimationTime = performance.now();

        if (!animationFrameId) {
            animationFrameId = requestAnimationFrame(animateComparison);
        }

    } else {

        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;

    }

}, { threshold: 0.1 });

heroObserver.observe(hero);

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;

    } else if (heroVisible && !animationFrameId) {

        lastAnimationTime = performance.now();
        animationFrameId = requestAnimationFrame(animateComparison);

    }

});


/* =====================================================
   MOUSE DOWN
===================================================== */

comparisonButton.addEventListener(
    "mousedown",
    function(event) {

        event.preventDefault();

        isDragging = true;
        autoAnimation = false;

    }
);


/* =====================================================
   TOUCH START
===================================================== */

comparisonButton.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        isDragging = true;
        autoAnimation = false;

    },
    {
        passive: false
    }
);


/* =====================================================
   MOUSE MOVE
===================================================== */

document.addEventListener(
    "mousemove",
    function(event) {

        if (!isDragging) {
            return;
        }

        moveComparison(
            event.clientX
        );

    }
);


/* =====================================================
   TOUCH MOVE
===================================================== */

document.addEventListener(
    "touchmove",
    function(event) {

        if (!isDragging) {
            return;
        }

        event.preventDefault();

        const touch =
            event.touches[0];

        moveComparison(
            touch.clientX
        );

    },
    {
        passive: false
    }
);


/* =====================================================
   MOUSE UP
===================================================== */

document.addEventListener(
    "mouseup",
    function() {

        isDragging = false;

    }
);


/* =====================================================
   TOUCH END
===================================================== */

document.addEventListener(
    "touchend",
    function() {

        isDragging = false;

    }
);


/* =====================================================
   COMPARISON FUNCTION
===================================================== */

function moveComparison(clientX) {

    const rect =
        hero.getBoundingClientRect();

    let position =
        (
            (clientX - rect.left)
            /
            rect.width
        ) * 100;

    position =
        Math.max(
            5,
            Math.min(
                95,
                position
            )
        );

    animationPosition =
        position;

    hero.style.setProperty(
        "--compare-position",
        position + "%"
    );

    comparisonButton.setAttribute(
        "aria-valuenow",
        Math.round(position)
    );

}


/* =====================================================
   CLICK ANYWHERE ON HERO
===================================================== */

hero.addEventListener(
    "click",
    function(event) {

        if (
            event.target === comparisonButton ||
            comparisonButton.contains(event.target)
        ) {
            return;
        }

        moveComparison(
            event.clientX
        );

    }
);


/* =====================================================
   KEYBOARD SLIDER
===================================================== */

comparisonButton.addEventListener(
    "keydown",
    function(event) {

        const current =
            parseFloat(
                getComputedStyle(hero)
                    .getPropertyValue(
                        "--compare-position"
                    )
            ) || 50;

        if (
            event.key === "ArrowLeft" ||
            event.key === "ArrowRight"
        ) {

            event.preventDefault();

            let newPosition =
                current +
                (
                    event.key === "ArrowRight"
                        ? 5
                        : -5
                );

            newPosition =
                Math.max(
                    5,
                    Math.min(
                        95,
                        newPosition
                    )
                );

            autoAnimation = false;

            animationPosition =
                newPosition;

            hero.style.setProperty(
                "--compare-position",
                newPosition + "%"
            );

            comparisonButton.setAttribute(
                "aria-valuenow",
                Math.round(newPosition)
            );

        }

    }
);

document.addEventListener("DOMContentLoaded", () => {
    const requestButton = document.querySelector(
        'nav a[href="#request"], .nav-request, .request-btn'
    );

    if (!requestButton) return;

    // تنظیم ظاهر و انیمیشن
    requestButton.style.display = "inline-block";
    requestButton.style.transformOrigin = "center";

    function vibrateRequest() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        requestButton.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-3px)" },
                { transform: "translateX(3px)" },
                { transform: "translateX(-3px)" },
                { transform: "translateX(3px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 400,
                easing: "ease-in-out"
            }
        );
    }

    // لرزش اولیه و تکرار هر 2.5 ثانیه
    vibrateRequest();
    setInterval(vibrateRequest, 6000);
});

/* ******************************************************************************************************************************** */
/* تغییر تم روشن و تاریک */

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

const savedTheme =
    localStorage.getItem(
        "siteTheme"
    );


if (
    savedTheme === "light"
) {

    document.body.classList.add(
        "light-theme"
    );

    

    themeToggle.setAttribute(
        "aria-pressed",
        "true"
    );

} else {

    

    themeToggle.setAttribute(
        "aria-pressed",
        "false"
    );

}


themeToggle.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "light-theme"
        );

        const isLight =
            document.body.classList.contains(
                "light-theme"
            );

        if (isLight) {

            

            themeToggle.setAttribute(
                "aria-pressed",
                "true"
            );

            localStorage.setItem(
                "siteTheme",
                "light"
            );

        } else {

            

            themeToggle.setAttribute(
                "aria-pressed",
                "false"
            );

            localStorage.setItem(
                "siteTheme",
                "dark"
            );

        }

    }
);

/* ******************************************************************************************************************************** */
/* انیمیشن پایین صفحه اول */

const counters =
    document.querySelectorAll(".counter");


function animateCounter(counter) {

    const target =
        Number(
            counter.dataset.target
        );

    const suffix =
        counter.dataset.suffix || "";

    const duration = 2200;

    const startTime =
        performance.now();


    function updateCounter(currentTime) {

        const elapsed =
            currentTime - startTime;

        const progress =
            Math.min(
                elapsed / duration,
                1
            );

        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );

        const currentValue =
            Math.floor(
                eased * target
            );

        counter.textContent =
            currentValue + suffix;

        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        } else {

            counter.textContent =
                target + suffix;

        }

    }


    counter.textContent =
        "0" + suffix;

    requestAnimationFrame(
        updateCounter
    );

}


const counterObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                const counter =
                    entry.target;

                if (
                    entry.isIntersecting
                ) {

                    animateCounter(
                        counter
                    );

                } else {

                    const suffix =
                        counter.dataset.suffix || "";

                    counter.textContent =
                        "0" + suffix;

                }

            });

        },

        {
            threshold: 0.5
        }

    );


counters.forEach(counter => {

    counterObserver.observe(
        counter
    );

});

/* ******************************************************************************************************************************** */
/* انیمیشن صفحه دوم */

const processSection =
    document.getElementById(
        "process"
    );


const processObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    processSection.classList.remove(
                        "process-animate"
                    );

                    void processSection.offsetWidth;

                    processSection.classList.add(
                        "process-animate"
                    );

                } else {

                    processSection.classList.remove(
                        "process-animate"
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


processObserver.observe(
    processSection
);

/* ******************************************************************************************************************************** */

/* VIDEO PLAYER */

const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach((card) => {
    const video = card.querySelector("video");
    const preview = card.querySelector(".video-preview");
    const playButton = card.querySelector(".play-button");

    if (!video || !preview || !playButton) return;

    const previewStart =
        Number(video.dataset.previewStart) || 0;

    // نمایش و مخفی کردن وضعیت پخش
    function updatePlayer() {
        preview.classList.toggle("is-playing", !video.paused);
    }

    // کلیک روی Play
    playButton.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();

        // توقف تمام ویدئوهای دیگر
        videoCards.forEach((otherCard) => {
            const otherVideo = otherCard.querySelector("video");

            if (otherVideo && otherVideo !== video) {
                otherVideo.pause();
            }
        });

        if (video.paused) {
            try {
                if (video.readyState < 1) {
                    await new Promise((resolve) => {
                        video.addEventListener("loadedmetadata", resolve, {
                            once: true
                        });

                        video.load();
                    });
                }

                if (video.currentTime < previewStart) {
                    video.currentTime = previewStart;
                }

                await video.play();

            } catch (error) {
                updatePlayer();
            }

        } else {
            video.pause();
        }
    });

    // هماهنگی دکمه با وضعیت واقعی ویدئو
    video.addEventListener("play", updatePlayer);
    video.addEventListener("pause", updatePlayer);
    video.addEventListener("ended", () => {
        video.currentTime = previewStart;
        updatePlayer();
    });

});


/* ******************************************************************************************************************************** */
/* انیمیشن تصاویر صفحه درباره ما */

const aboutSlides =
    document.querySelectorAll(
        ".about-slide"
    );

let aboutCurrentSlide = 0;

const ABOUT_SLIDE_DURATION =
    4000;


aboutSlides.forEach(
    (slide, index) => {

        slide.classList.toggle(
            "active",
            index === 0
        );

    }
);


if (
    aboutSlides.length > 1
) {

    setInterval(
        () => {

            aboutSlides[
                aboutCurrentSlide
            ].classList.remove(
                "active"
            );

            aboutCurrentSlide =
                (
                    aboutCurrentSlide + 1
                )
                %
                aboutSlides.length;

            aboutSlides[
                aboutCurrentSlide
            ].classList.add(
                "active"
            );

        },
        ABOUT_SLIDE_DURATION
    );

}

/* ******************************************************************************************************************************** */
/* انیمیشن متن صفحه درباره ما */

const aboutSection =
    document.querySelector(
        "#about"
    );


const aboutParagraphs =
    document.querySelectorAll(
        "#about .about-content p"
    );


/* SAVE ORIGINAL TEXT */

aboutParagraphs.forEach(
    paragraph => {

        if (
            !paragraph.dataset.originalText
        ) {

            paragraph.dataset.originalText =
                paragraph.textContent.trim();

        }

    }
);


let aboutTypingRunning = false;

let aboutTypingToken = 0;


/* RESET */

function resetAboutText() {

    aboutParagraphs.forEach(
        paragraph => {

            paragraph.classList.remove(
                "typing"
            );

            paragraph.textContent =
                "";

        }
    );

}


/* TYPE PARAGRAPH */

function typeParagraph(
    paragraph,
    text,
    token,
    speed = 5,
    callback
) {

    paragraph.classList.add(
        "typing"
    );

    let index = 0;


    function typeNextCharacter() {

        if (
            token !==
            aboutTypingToken
        ) {

            return;

        }


        if (
            index <
            text.length
        ) {

            paragraph.textContent +=
                text.charAt(index);

            index++;

            setTimeout(
                typeNextCharacter,
                speed
            );

        } else {

            paragraph.classList.remove(
                "typing"
            );

            if (callback) {
                callback();
            }

        }

    }


    typeNextCharacter();

}


/* START */

function startAboutTyping() {

    aboutTypingToken++;

    const currentToken =
        aboutTypingToken;

    aboutTypingRunning =
        true;

    resetAboutText();

    let currentParagraph = 0;


    function nextParagraph() {

        if (
            currentToken !==
            aboutTypingToken
        ) {

            return;

        }


        if (
            currentParagraph >=
            aboutParagraphs.length
        ) {

            aboutTypingRunning =
                false;

            return;

        }


        const paragraph =
            aboutParagraphs[
                currentParagraph
            ];

        const text =
            paragraph.dataset.originalText;


        typeParagraph(
            paragraph,
            text,
            currentToken,
            5,
            () => {

                currentParagraph++;

                nextParagraph();

            }
        );

    }


    nextParagraph();

}


/* ABOUT OBSERVER */

const aboutTextObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    if (
                        !aboutTypingRunning
                    ) {

                        startAboutTyping();

                    }

                } else {

                    aboutTypingToken++;

                    aboutTypingRunning =
                        false;

                    resetAboutText();

                }

            });

        },

        {
            threshold: 0.35
        }

    );


if (aboutSection) {

    aboutTextObserver.observe(
        aboutSection
    );

}
