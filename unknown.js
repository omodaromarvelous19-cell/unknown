/* =========================
   PASSWORD LOCK SCREEN
========================= */
const correctPassword = "Omomo"; // change to your secret

const lockScreen = document.getElementById("lockScreen");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const hintBtn = document.getElementById("hintBtn");
const errorMessage = document.getElementById("errorMessage");

function unlock() {
    lockScreen.style.opacity = "0";
    setTimeout(() => {
        lockScreen.style.display = "none";
    }, 800);
}

// auto-unlock if correct
passwordInput.addEventListener("input", () => {
    if (passwordInput.value === correctPassword) unlock();
});

unlockBtn.addEventListener("click", () => {
    if (passwordInput.value === correctPassword) {
        unlock();
    } else {
        errorMessage.textContent = "That’s not our secret 😌💕";
        document.querySelector(".lock-card").classList.add("shake");
        setTimeout(() => {
            document.querySelector(".lock-card").classList.remove("shake");
        }, 400);
        passwordInput.value = "";
    }
});

hintBtn.addEventListener("click", () => {
    errorMessage.textContent = "Hint: It’s what I always call you 😌💕";
});

/* =========================
   MAIN TITLE
========================= */
document.getElementById("mainTitle").textContent =
"To The Most Beautiful Girl In My World ❤️";

/* =========================
   PAGE TRANSITION
========================= */
const loveBtn = document.getElementById("loveBtn");
const landing = document.querySelector(".landing");
const loveStory = document.getElementById("loveStory");

loveBtn.addEventListener("click", () => {
    landing.style.opacity = "0";
    setTimeout(() => {
        landing.style.display = "none";
        loveStory.style.display = "flex";
        setTimeout(() => loveStory.style.opacity = "1", 100);
    }, 1000);
});

/* =========================
   FLOATING HEARTS
========================= */
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 300);

/* =========================
   CONFETTI ON YES
========================= */
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let confetti = [];

document.getElementById("yesBtn").addEventListener("click", () => {
    document.getElementById("proposalMessage").textContent =
    "I LOVE YOU FOREVER ❤️";
    for (let i = 0; i < 200; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 6 + 2,
            speed: Math.random() * 5 + 2
        });
    }
    animateConfetti();
});

// NO button does nothing
document.getElementById("noBtn").addEventListener("click", () => {});

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((c, i) => {
        ctx.fillStyle = `hsl(${Math.random()*360},100%,50%)`;
        ctx.fillRect(c.x, c.y, c.size, c.size);
        c.y += c.speed;
        if (c.y > canvas.height) confetti.splice(i,1);
    });
    if (confetti.length > 0) requestAnimationFrame(animateConfetti);
}

/* =========================
   MUSIC CONTROL
========================= */
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            musicBtn.textContent = "Pause Music 🎵";
        }).catch((err) => {
            console.log("Music play was blocked:", err);
        });
    } else {
        bgMusic.pause();
        musicBtn.textContent = "Play Music 🎵";
    }
});
