document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. SETTINGS
    // ==========================================

    const birthdayPerson = "Thingarii";

    const balloonMessages = [
        "You deserve all the happiness in the world! 💗",
        "Never stop smiling. Your smile is precious! 🌷",
        "Wishing you endless memories with me obv! ✨",
        "Thank you for being such a Bujjikonda! 💜",
        "May all your dreams come true! 🦋"
    ];

    function get(id) {
        return document.getElementById(id);
    }

    // ==========================================
    // 2. GET HTML ELEMENTS
    // ==========================================

    const screens = document.querySelectorAll(".screen");
    const openGift = get("openGift");
    const birthdayMusic = get("birthdayMusic");

    const candles = document.querySelectorAll(".candle");
    const wishMessage = get("wishMessage");
    const candleHint = get("candleHint");

    const balloons = document.querySelectorAll(".balloon");
    const balloonMessage = get("balloonMessage");

    const openLetter = get("openLetter");
    const letterPaper = get("letterPaper");
    const envelopeWrap = document.querySelector(".envelope-wrap");

    const finalButton = get("finalButton");
    const replayButton = get("replayButton");

    // ==========================================
    // 3. PERSONALIZE NAME
    // ==========================================

    document.querySelectorAll(".person-name").forEach(function (element) {
        element.textContent = birthdayPerson;
    });

    // ==========================================
    // 4. SCREEN NAVIGATION
    // ==========================================

    function showScreen(screenId) {
        screens.forEach(function (screen) {
            screen.classList.remove("active");
        });

        const targetScreen = get(screenId);

        if (targetScreen) {
            targetScreen.classList.add("active");
        } else {
            console.error("Screen not found:", screenId);
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // ==========================================
    // 5. CONFETTI
    // ==========================================

    function createConfetti(amount = 35) {
        const colors = [
            "#b5d8a8",
            "#c9b5e8",
            "#f5c6d6",
            "#fff0c9",
            "#ffffff"
        ];

        for (let i = 0; i < amount; i++) {
            const confetti = document.createElement("div");

            confetti.style.position = "fixed";
            confetti.style.left = Math.random() * 100 + "vw";
            confetti.style.top = "-15px";
            confetti.style.width = "8px";
            confetti.style.height = "8px";

            confetti.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            confetti.style.borderRadius =
                Math.random() > 0.5 ? "50%" : "2px";

            confetti.style.zIndex = "9999";
            confetti.style.pointerEvents = "none";

            confetti.style.transition =
                "transform 3s linear, opacity 3s linear";

            document.body.appendChild(confetti);

            requestAnimationFrame(function () {
                confetti.style.transform =
                    `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`;

                confetti.style.opacity = "0";
            });

            setTimeout(function () {
                confetti.remove();
            }, 3200);
        }
    }

    // ==========================================
    // 6. SMOOTH BACKGROUND MUSIC
    // ==========================================

    let musicFadeFrame = null;

    function fadeMusic(targetVolume, duration = 1500) {
        if (!birthdayMusic) return;

        if (musicFadeFrame) {
            cancelAnimationFrame(musicFadeFrame);
        }

        const startingVolume = birthdayMusic.volume;
        const startTime = performance.now();

        function updateVolume(now) {
            const progress = Math.min(
                (now - startTime) / duration,
                1
            );

            birthdayMusic.volume =
                startingVolume +
                (targetVolume - startingVolume) * progress;

            if (progress < 1) {
                musicFadeFrame = requestAnimationFrame(updateVolume);
            } else {
                musicFadeFrame = null;
            }
        }

        musicFadeFrame = requestAnimationFrame(updateVolume);
    }

    async function startBirthdayMusic() {
        if (!birthdayMusic) {
            console.error("Music element not found in HTML.");
            return;
        }

        try {
            if (birthdayMusic.paused) {
                birthdayMusic.volume = 0;
                await birthdayMusic.play();
            }

            fadeMusic(0.5, 1800);
            console.log("Birthday music is playing!");

        } catch (error) {
            console.error("Music playback failed:", error);
        }
    }

    if (birthdayMusic) {
        birthdayMusic.addEventListener("error", function () {
            console.error(
                "Could not load Song.mp3.mp3. Check the file name and location."
            );
        });
    }

    // ==========================================
    // 7. OPEN THE FIRST GIFT
    // ==========================================

    if (openGift) {
        openGift.addEventListener("click", function () {

            // Start music from the user's click
            startBirthdayMusic();

            // Activate candlelight mode
            document.body.classList.add("candle-mode");

            // Move to birthday page
            showScreen("birthday");

            createConfetti(45);
        });
    }

    // ==========================================
    // 8. NEXT BUTTONS
    // ==========================================

    document.querySelectorAll(".next-btn").forEach(function (button) {
        button.addEventListener("click", function () {

            const nextScreen = button.getAttribute("data-next");

            if (nextScreen) {
                if (get("birthday").classList.contains("active")) {
                    document.body.classList.remove("candle-mode");
                }

                showScreen(nextScreen);
            }
        });
    });

    // ==========================================
    // 9. BIRTHDAY CAKE AND CANDLES
    // ==========================================

    let candlesBlown = 0;

    candles.forEach(function (candle) {
        candle.addEventListener("click", function () {

            if (candle.classList.contains("blown")) {
                return;
            }

            candle.classList.add("blown");
            candlesBlown++;

            if (candlesBlown === candles.length) {

                if (wishMessage) {
                    wishMessage.classList.remove("hidden");
                    wishMessage.classList.add("show");
                }

                if (candleHint) {
                    candleHint.textContent =
                        "All your wishes are on their way! ♡";
                }

                createConfetti(30);

                // Let the smoke show before restoring the room lighting
                setTimeout(function () {
                    document.body.classList.remove("candle-mode");
                }, 1800);
            }
        });
    });

    // ==========================================
    // 10. BALLOONS AND MESSAGES
    // ==========================================

    let balloonsPopped = 0;

    balloons.forEach(function (balloon, index) {
        balloon.addEventListener("click", function () {

            if (balloon.classList.contains("popped")) {
                return;
            }

            balloon.classList.add("popped");
            balloonsPopped++;

            const messageIndex = Number(balloon.dataset.index);

            const message =
                balloonMessages[messageIndex] || balloonMessages[index];

            if (balloonMessage) {
                balloonMessage.textContent = message;
                balloonMessage.classList.add("show");
            }

            createConfetti(12);

            if (
                balloonsPopped === balloons.length &&
                balloonMessage
            ) {
                balloonMessage.textContent =
                    "That's how special you are! Happy Birthday! 💗";
            }
        });
    });

    // ==========================================
    // 11. OPEN THE LETTER
    // ==========================================

    if (openLetter) {
        openLetter.addEventListener("click", function () {

            // Give music another chance if it hasn't started
            startBirthdayMusic();

            // Hide envelope after clicking
            if (envelopeWrap) {
                envelopeWrap.classList.add("hidden");
            }

            // Reveal the letter
            if (letterPaper) {
                letterPaper.classList.remove("hidden");
                letterPaper.classList.remove("open");

                // Restart reveal animation
                void letterPaper.offsetWidth;

                letterPaper.classList.add("open");
            }

            createConfetti(25);

            // Reveal final button
            if (finalButton) {
                finalButton.classList.remove("hidden");
                finalButton.classList.add("show");
            }
        });
    }

    // ==========================================
    // 12. FINAL CELEBRATION
    // ==========================================

    if (finalButton) {
        finalButton.addEventListener("click", function () {

            showScreen("finale");

            // Gently lower the music for the final message
            fadeMusic(0.28, 1800);

            createConfetti(100);
        });
    }

    // ==========================================
    // 13. REPLAY EVERYTHING
    // ==========================================

    if (replayButton) {
        replayButton.addEventListener("click", function () {

            // Reset candles
            candlesBlown = 0;

            candles.forEach(function (candle) {
                candle.classList.remove("blown");
            });

            if (wishMessage) {
                wishMessage.classList.remove("show");
                wishMessage.classList.add("hidden");
            }

            if (candleHint) {
                candleHint.textContent =
                    "Tap each candle to make a wish ✨";
            }

            // Reset balloons
            balloonsPopped = 0;

            balloons.forEach(function (balloon) {
                balloon.classList.remove("popped");
            });

            if (balloonMessage) {
                balloonMessage.textContent = "Choose a balloon ♡";
                balloonMessage.classList.remove("show");
            }

            // Reset letter and envelope
            if (letterPaper) {
                letterPaper.classList.remove("open");
                letterPaper.classList.add("hidden");
            }

            if (envelopeWrap) {
                envelopeWrap.classList.remove("hidden");
            }

            if (openLetter) {
                openLetter.classList.remove("opened");
            }

            if (finalButton) {
                finalButton.classList.remove("show");
                finalButton.classList.add("hidden");
            }

            // Restore candlelight and return to opening screen
            document.body.classList.remove("candle-mode");

            showScreen("welcome");

            // Keep music playing, returning to normal volume
            fadeMusic(0.5, 1200);
        });
    }

    // ==========================================
    // 14. DREAMY SCRAPBOOK PHOTO VIEWER
    // ==========================================

    const memoryPhotos = document.querySelectorAll(".memory-photo img");

    if (memoryPhotos.length > 0) {

        const lightbox = document.createElement("div");
        lightbox.className = "photo-lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Memory photo viewer");

        const enlargedPhoto = document.createElement("img");
        enlargedPhoto.alt = "Enlarged memory photo";

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.innerHTML = "&times;";
        closeButton.setAttribute("aria-label", "Close photo");

        lightbox.appendChild(enlargedPhoto);
        lightbox.appendChild(closeButton);

        document.body.appendChild(lightbox);

        function closePhoto() {
            lightbox.classList.remove("open");
        }

        memoryPhotos.forEach(function (photo) {
            photo.addEventListener("click", function () {
                enlargedPhoto.src = photo.src;
                enlargedPhoto.alt = photo.alt;

                lightbox.classList.add("open");
            });
        });

        closeButton.addEventListener("click", closePhoto);

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closePhoto();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closePhoto();
            }
        });
    }

    // ==========================================
    // 15. INITIAL SETUP
    // ==========================================

    // Ensure letter starts hidden
    if (letterPaper) {
        letterPaper.classList.add("hidden");
        letterPaper.classList.remove("open");
    }

    if (finalButton) {
        finalButton.classList.add("hidden");
        finalButton.classList.remove("show");
    }

    showScreen("welcome");

    console.log("Birthday surprise loaded successfully!");

});