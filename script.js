const canvas = document.createElement("canvas");
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* IMPORTANT FIX */
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.zIndex = "9999";   // ❗ FIXED (was -1)
canvas.style.pointerEvents = "none";

let mouse = { x: 0, y: 0 };

window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Dot {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;

        this.dx = (Math.random() - 0.5) * 1.5;
        this.dy = (Math.random() - 0.5) * 1.5;
    }

    update() {
        this.x += this.dx;
        this.y += this.dy;

        if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.dy *= -1;

        let distX = mouse.x - this.x;
        let distY = mouse.y - this.y;
        let dist = Math.sqrt(distX * distX + distY * distY);

        if (dist < 120) {
            this.x -= distX / 25;
            this.y -= distY / 25;
        }
    }

    draw() {
        ctx.beginPath();

        ctx.shadowBlur = 20;
        ctx.shadowColor = "red";

        ctx.fillStyle = "red";

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

let dots = [];

for (let i = 0; i < 120; i++) {
    dots.push(new Dot());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < dots.length; i++) {
        dots[i].update();
        dots[i].draw();
    }

    requestAnimationFrame(animate);
}

animate();
