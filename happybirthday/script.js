/* ========== lady don ========== */

const LETTER = `On this special day, I just want you to know how special you are.

Some people come into our lives and make everything a little brighter. You are one of those people.

I hope your birthday is filled with endless smiles, beautiful surprises, and all the happiness your heart can hold.

May you always shine like the brightest star in my universe.

Keep smiling, keep being amazing, and never stop being you.

Happy Birthday, My Lady Don. ❤️

You deserve all the love in the world.`;

const SIGNATURE = "- Nasir & sahil ♥";

const PHOTOS = [
    //    "photos/myladydon1.jpeg",
    //    "photos/mylady2.jpeg",
    //    "photos/mylady1.jpeg",
    //    "photos/myladydon2.jpeg",
    //    "photos/myladydon9.jpeg",
    //    "photos/myladydon4.jpeg",
    //    "photos/mylady3.jpeg",
    //    "photos/myladydon5.jpeg",
    //    "photos/myladydon6.jpeg",
    //    "photos/myladydon7.jpeg",
    //    "photos/myladydon8.jpeg",
    //    "photos/myladydon3.jpeg",
    //    "photos/myladydon10.jpeg",
    //    "photos/myladydon11.jpeg",
    //    "photos/myladydon12.jpeg",
    //    "photos/the_my_lady_don.jpeg",
    //    "photos/myladydon13.jpeg"
];

const HEARTS = ["❤️", "💖", "💗", "💕", "💘", "💓", "💞"];

/* ========== Helpers ========== */

const $ = (id) => document.getElementById(id);
const randomHeart = () => HEARTS[Math.floor(Math.random() * HEARTS.length)];

/* ========== Star background ========== */

const canvas = $("stars");
const ctx = canvas.getContext("2d");
const mouse = { x: 0, y: 0 };
let stars = [];

function resizeCanvas() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

    stars = Array.from({ length: 110 }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        size: Math.random() * 1.8,
        phase: Math.random(),
        speed: Math.random() * 0.015 + 0.003
    }));
}

function drawStars() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (const star of stars) {
        star.phase += star.speed;
        const opacity = 0.3 + Math.abs(Math.sin(star.phase)) * 0.7;

        ctx.beginPath();
        ctx.arc(star.x + mouse.x, star.y + mouse.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 230, ${opacity})`;
        ctx.fill();
    }

    requestAnimationFrame(drawStars);
}

addEventListener("resize", resizeCanvas);
addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / innerWidth - 0.5) * 12;
    mouse.y = (event.clientY / innerHeight - 0.5) * 12;
});

resizeCanvas();
drawStars();

/* ========== Tree leaves ========== */

const leaves = $("leaves");

function createLeaf(x, y, size, symbol) {
    const leaf = document.createElementNS("http://www.w3.org/2000/svg", "text");
    leaf.textContent = symbol;
    leaf.setAttribute("x", x);
    leaf.setAttribute("y", y);
    leaf.setAttribute("font-size", size);
    leaves.appendChild(leaf);
    return leaf;
}

// Dil ke shape mein patte, beech se bahar ki taraf khilte hain
function generateHeartLeaves() {
    const center = { x: 395, y: 320 };

    const points = Array.from({ length: 150 }, () => {
        const t = Math.random() * Math.PI * 2;
        const spread = Math.sqrt(Math.random());
        const x = 16 * Math.sin(t) ** 3;
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);

        return { x: center.x + x * 3.9 * spread, y: center.y - y * 3.7 * spread };
    });

    const distance = (point) => Math.hypot(point.x - center.x, point.y - center.y);
    points.sort((a, b) => distance(a) - distance(b));

    leaves.replaceChildren();

    points.forEach((point, i) => {
        const leaf = createLeaf(point.x, point.y, 12 + Math.random() * 8, HEARTS[i % HEARTS.length]);
        leaf.setAttribute("text-anchor", "middle");
        leaf.setAttribute("class", "leaf");
        leaf.style.animationDelay = `${2 + i * 0.018}s`;
    });
}

/* ========== Bow and arrow ========== */

const shootBtn = $("shootBtn");
const bow = $("bowGroup");
const arrow = $("arrowGroup");
const bowString = $("bowString");
const heart = $("heartGroup");
const stuckArrow = $("stuckArrow");
const tree = $("treeGroup");
const birthdayMessage = $("birthdayMessage");
const afterActions = $("afterActions");

const STRING_REST = "M145 95 L145 375";
const STRING_PULLED = "M145 95 Q90 235 145 375";

let running = false;

function shootArrow() {
    if (running) return;
    running = true;
    shootBtn.disabled = true;
    bowString.setAttribute("d", STRING_PULLED);

    setTimeout(() => {
        bowString.setAttribute("d", STRING_REST);
        arrow.classList.add("fired");
    }, 400);

    setTimeout(() => {
        stuckArrow.setAttribute("opacity", "1");
        heart.classList.replace("floating-heart", "hit");
    }, 950);

    setTimeout(() => {
        heart.classList.replace("hit", "fall");
        bow.classList.add("hide");
    }, 2100);

    // Tree, trunk, branches aur patton ki timing CSS sambhalti hai
    setTimeout(() => {
        stuckArrow.setAttribute("opacity", "0");
        tree.classList.add("show");
    }, 3400);

    setTimeout(() => {
        birthdayMessage.classList.add("show");
        afterActions.hidden = false;
        shootBtn.hidden = true;
        running = false;
    }, 8500);
}

// "Shoot again" sirf animation khatam hone ke baad dikhta hai
function resetAnimation() {
    bow.classList.remove("hide");
    arrow.classList.remove("fired");
    heart.classList.remove("fall");
    heart.classList.add("floating-heart");
    tree.classList.remove("show");
    birthdayMessage.classList.remove("show");
    afterActions.hidden = true;
    generateHeartLeaves();
}

shootBtn.addEventListener("click", shootArrow);
bow.addEventListener("click", () => {
    if (!shootBtn.hidden) shootArrow();
});
$("againBtn").addEventListener("click", () => {
    resetAnimation();
    shootArrow();
});
$("readBtn").addEventListener("click", () => {
    $("letter").scrollIntoView({ behavior: "smooth" });
});

generateHeartLeaves();

/* ========== Falling hearts ========== */

setInterval(() => {
    if (!tree.classList.contains("show")) return;

    const leaf = createLeaf(320 + Math.random() * 150, 275 + Math.random() * 60, 15, randomHeart());
    leaf.style.pointerEvents = "none";

    leaf.animate(
        [
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${Math.random() * 80 - 40}px, 210px) rotate(180deg)`, opacity: 0 }
        ],
        { duration: 4500, easing: "ease-in" }
    ).onfinish = () => leaf.remove();
}, 1800);

/* ========== Letter typing ========== */

const typedText = $("typedText");
const signature = $("signature");

signature.textContent = SIGNATURE;

function typeLetter(index = 0) {
    if (index < LETTER.length) {
        typedText.textContent = LETTER.slice(0, index + 1);
        setTimeout(typeLetter, 32, index + 1);
        return;
    }

    $("cursor").hidden = true;
    signature.classList.add("show");
}

const letterObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    letterObserver.disconnect();
    typeLetter();
}, { threshold: 0.25 });

letterObserver.observe($("letterCard"));

/* ========== Photo gallery and lightbox ========== */

const lightbox = $("lightbox");
const closeLightbox = () => lightbox.classList.remove("open");

const photoObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("visible");
        photoObserver.unobserve(entry.target);
    }
}, { threshold: 0.1 });

PHOTOS.forEach((src, index) => {
    const frame = document.createElement("div");
    const img = document.createElement("img");

    frame.className = "photo";
    img.src = src;
    img.alt = `Birthday memory ${index + 1}`;
    img.loading = "lazy";
    img.onerror = () => {
        frame.textContent = "a memory goes here ♥";
        frame.style.cursor = "default";
    };

    frame.addEventListener("click", () => {
        if (!img.isConnected || !img.naturalWidth) return;
        $("lightboxImage").src = src;
        lightbox.classList.add("open");
    });

    frame.appendChild(img);
    $("galleryGrid").appendChild(frame);
    photoObserver.observe(frame);
});

$("closeBtn").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
});

/* ========== Music ========== */

const song = $("song");

// Music preload + infinite loop
song.preload = "auto";
song.loop = true;

// Website open hote hi music play karne ki koshish
window.addEventListener("load", () => {
    song.load();

    song.play().catch(() => {
        // Browser autoplay block kare toh first interaction par play
        const startMusic = () => {
            song.play();
            document.removeEventListener("click", startMusic);
            document.removeEventListener("keydown", startMusic);
        };

        document.addEventListener("click", startMusic);
        document.addEventListener("keydown", startMusic);
    });
});
