// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// ─── Background Music (MP3) ────────────────────────
const bgMusic = document.getElementById("bg-music");
bgMusic.volume = 0.5;
let musicMuted = false;

// Log audio errors for debugging
bgMusic.addEventListener("error", (e) => {
    console.error("Audio error:", bgMusic.error);
});

bgMusic.addEventListener("canplaythrough", () => {
    console.log("Audio loaded and ready to play!");
});

// ── Music Toggle Button ──
const musicToggle = document.getElementById("music-toggle");

musicToggle.addEventListener("click", () => {
    musicMuted = !musicMuted;
    if (musicMuted) {
        bgMusic.pause();
        musicToggle.textContent = "🔇";
        musicToggle.classList.add("muted");
    } else {
        bgMusic.play();
        musicToggle.textContent = "🔊";
        musicToggle.classList.remove("muted");
    }
});

// Click Envelope
envelope.addEventListener("click", () => {
    const wrapper = document.querySelector(".envelope-wrapper");

    // Add open class to trigger CSS animation
    wrapper.classList.add("open");

    // Start music on envelope click
    bgMusic.play().then(() => {
        console.log("Music started successfully!");
    }).catch((err) => {
        console.error("Music play failed:", err);
    });
    musicToggle.textContent = "🔊";
    musicToggle.style.opacity = "1";
    musicToggle.style.pointerEvents = "auto";

    // Wait for envelope animation to finish (flap + letter slide out)
    setTimeout(() => {
        envelope.style.transition = "opacity 0.6s ease";
        envelope.style.opacity = "0";

        setTimeout(() => {
            envelope.style.display = "none";
            letter.style.display = "flex";

            setTimeout(() => {
                document.querySelector(".letter-window").classList.add("open");
            }, 50);
        }, 600);
    }, 1500); // 1.5s total for the envelope opening sequence
});

// Logic to move the NO btn
noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// YES is clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";

    // Confetti Explosion
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#ffffff']
    });

    // Side cannons for extra celebration
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff69b4', '#ff1493', '#ffffff']
        });
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff69b4', '#ff1493', '#ffffff']
        });
    }, 250);
});

// ── Floating Hearts Logic ──
const heartsContainer = document.getElementById("hearts-container");

function createFloatingHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤";

    // Random position, size, duration, and drift
    const startX = Math.random() * 100;
    const size = Math.random() * (30 - 15) + 15;
    const duration = Math.random() * (10 - 5) + 5;
    const drift = (Math.random() * 100 - 50) + "px";
    const rotation = (Math.random() * 360) + "deg";

    heart.style.left = startX + "vw";
    heart.style.fontSize = size + "px";
    heart.style.animationDuration = duration + "s";
    heart.style.setProperty("--drift", drift);
    heart.style.setProperty("--rotation", rotation);

    // Soft variation in pink colors
    const pinks = ["#ff69b4", "#ff1493", "#ffb6c1", "#ffc0cb"];
    heart.style.color = pinks[Math.floor(Math.random() * pinks.length)];
    heart.style.opacity = Math.random() * (0.6 - 0.2) + 0.2;

    heartsContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Initial batch
for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingHeart, Math.random() * 3000);
}

// Continuous spawning
setInterval(createFloatingHeart, 600);

