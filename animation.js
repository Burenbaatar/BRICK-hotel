/* ==========================================
   BRICK HOTEL — EDITORIAL MOTION ENGINE
========================================== */

(() => {

    const root = document.documentElement;

    /* Давхар ажиллахаас хамгаалах */

    if (root.classList.contains("brick-motion-ready")) {
        return;
    }

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    root.classList.add("brick-motion-ready");

    if (!("IntersectionObserver" in window)) {
        return;
    }


  const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            const boundary = entry.rootBounds?.bottom
                ?? window.innerHeight - 150;

            const visible =
                entry.boundingClientRect.top < boundary;

            const elements = entry.target.querySelectorAll(
                ".brick-image, .brick-copy"
            );

            elements.forEach((element) => {

                element.classList.toggle(
                    "brick-visible",
                    visible
                );

            });

            entry.target.classList.toggle(
                "brick-visible",
                visible
            );

        });

    },

    {
        threshold: 0,
        rootMargin: "0px 0px -150px 0px"
    }

);

    /* ===== ROOM ANIMATIONS ===== */

    const rooms = document.querySelectorAll(
        ".room, .uruu3, .uruu4"
    );

    rooms.forEach((room) => {

        const image = room.querySelector(
            ".room-img, .zurag"
        );

        const text = room.querySelector(
            ".room-text, .uruu-text, .uruu-text4"
        );

        if (!image || !text) return;


        /* Image reveal */

        image.classList.add("brick-image");


        /* Баруун талд байгаа зургууд */

        if (room.matches(".roomh, .uruu3, .uruu4")) {

            image.classList.add("brick-image-right");

        }


        /* Staggered text */

        text.classList.add("brick-copy");


        /* Scroll detection */

        observer.observe(room);

    });


    /* ===== SECTION ANIMATION ===== */

    const sections = document.querySelectorAll(
        ".text, .saaral, .doodtext"
    );

    sections.forEach((section) => {

        section.classList.add("brick-section");

        observer.observe(section);

    });

})();