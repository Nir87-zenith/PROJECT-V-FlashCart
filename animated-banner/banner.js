/* ==========================================================================
   FlashCart animated hero banner — behaviour
   - Auto-advances every 6.5s using the progress bar's CSS animation.
   - Pauses on hover, when the tab is hidden, or via the pause button.
   - Prev/next, dots, keyboard arrows and touch swipe all work.
   - Honours prefers-reduced-motion (no autoplay, no entrance animation).
   ========================================================================== */

(() => {
    "use strict";

    const banner = document.getElementById("fcBanner");
    if (!banner) return;

    const slides = Array.from(banner.querySelectorAll(".fc-slide"));
    if (slides.length === 0) return;

    const dots = Array.from(banner.querySelectorAll(".fc-dot"));
    const prevButton = banner.querySelector(".fc-nav--prev");
    const nextButton = banner.querySelector(".fc-nav--next");
    const playPauseButton = banner.querySelector(".fc-playpause");
    const progressFill = banner.querySelector(".fc-progress__fill");
    const status = banner.querySelector("[aria-live]");
    const viewport = banner.querySelector(".fc-banner__viewport");

    const AUTOPLAY_MS = 6500;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let current = 0;
    let playing = !motionQuery.matches;
    let hoverPaused = false;
    let documentHidden = document.hidden;

    const isRunning = () => playing && !hoverPaused && !documentHidden;

    function syncProgressState() {
        if (!progressFill) return;
        progressFill.style.animationPlayState = isRunning() ? "running" : "paused";
    }

    function restartProgress() {
        if (!progressFill) return;

        // Reset the animation so every slide gets a full interval.
        progressFill.style.animation = "none";
        void progressFill.offsetWidth;
        progressFill.style.animation = `fc-progress ${AUTOPLAY_MS}ms linear forwards`;
        progressFill.style.animationPlayState = isRunning() ? "running" : "paused";
    }

    function updatePlayButton() {
        if (!playPauseButton) return;

        const icon = playPauseButton.querySelector("i");
        if (icon) {
            icon.className = playing ? "fa-solid fa-pause" : "fa-solid fa-play";
        }
        playPauseButton.setAttribute(
            "aria-label",
            playing ? "Pause automatic rotation" : "Play automatic rotation"
        );
    }

    function setSlide(index, announce = false) {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            const active = i === current;
            slide.classList.toggle("is-active", active);
            slide.setAttribute("aria-hidden", String(!active));
            slide.toggleAttribute("inert", !active);
        });

        dots.forEach((dot, i) => {
            const active = i === current;
            dot.classList.toggle("is-active", active);
            if (active) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (announce && status) {
            const title = slides[current]
                .querySelector(".fc-title")
                ?.innerText.replace(/\s+/g, " ")
                .trim();
            status.textContent = `Slide ${current + 1} of ${slides.length}: ${title || ""}`;
        }

        restartProgress();
    }

    function step(delta) {
        setSlide(current + delta, true);
    }

    function setPlaying(value) {
        playing = value;
        updatePlayButton();
        syncProgressState();
    }

    prevButton?.addEventListener("click", () => step(-1));
    nextButton?.addEventListener("click", () => step(1));

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => setSlide(index, true));
    });

    playPauseButton?.addEventListener("click", () => {
        setPlaying(!playing);
    });

    // A finished progress bar means it is time for the next slide.
    progressFill?.addEventListener("animationend", () => {
        if (isRunning()) {
            setSlide(current + 1);
        }
    });

    // Pause while the pointer is over the banner (mouse only).
    banner.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        hoverPaused = true;
        syncProgressState();
    });

    banner.addEventListener("pointerleave", (event) => {
        if (event.pointerType !== "mouse") return;
        hoverPaused = false;
        syncProgressState();
    });

    // Pause while the tab is in the background.
    document.addEventListener("visibilitychange", () => {
        documentHidden = document.hidden;
        syncProgressState();
    });

    // Keyboard support when focus is inside the banner.
    banner.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
        }
    });

    // Swipe support for touch screens.
    let touchStartX = null;

    viewport?.addEventListener(
        "touchstart",
        (event) => {
            if (event.touches.length !== 1) return;
            touchStartX = event.touches[0].clientX;
        },
        { passive: true }
    );

    viewport?.addEventListener(
        "touchend",
        (event) => {
            if (touchStartX === null) return;

            const deltaX = event.changedTouches[0].clientX - touchStartX;
            touchStartX = null;

            if (Math.abs(deltaX) < 50) return;
            step(deltaX < 0 ? 1 : -1);
        },
        { passive: true }
    );

    // Follow live changes to the user's motion preference.
    const onMotionChange = (event) => setPlaying(!event.matches);
    if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", onMotionChange);
    } else if (typeof motionQuery.addListener === "function") {
        motionQuery.addListener(onMotionChange);
    }

    updatePlayButton();
    setSlide(0);
})();
