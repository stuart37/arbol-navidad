const canvas = document.getElementById("arbolCanvas");
const ctx = canvas.getContext("2d");

// Configuración de los copos de nieve
const copos = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    vel: Math.random() * 1.5 + 0.5
}));

// Coordenadas y colores de las luces del árbol
const luces = [
    { x: 200, y: 110, color: "#ff4d4d" },
    { x: 175, y: 150, color: "#ffd11a" },
    { x: 225, y: 155, color: "#4da6ff" },
    { x: 155, y: 210, color: "#ff66b3" },
    { x: 200, y: 220, color: "#4dff88" },
    { x: 245, y: 215, color: "#ffd11a" },
    { x: 135, y: 270, color: "#4da6ff" },
    { x: 185, y: 280, color: "#ff4d4d" },
    { x: 230, y: 275, color: "#ff66b3" },
    { x: 270, y: 270, color: "#ffd11a" },
    { x: 115, y: 335, color: "#4dff88" },
    { x: 170, y: 340, color: "#ffd11a" },
    { x: 225, y: 340, color: "#ff4d4d" },
    { x: 285, y: 335, color: "#4da6ff" }
];

// Función auxiliar para dibujar cada nivel del árbol
function dibujarTriangulo(x1, y1, x2, y2, x3, y3, color) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
}

// Función para dibujar una estrella de 5 puntas en la cima
function dibujarEstrella(cx, cy, puntas, radioExt, radioInt) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const paso = Math.PI / puntas;

    ctx.beginPath();
    ctx.moveTo(cx, cy - radioExt);

    for (let i = 0; i < puntas; i++) {
        x = cx + Math.cos(rot) * radioExt;
        y = cy + Math.sin(rot) * radioExt;
        ctx.lineTo(x, y);
        rot += paso;

        x = cx + Math.cos(rot) * radioInt;
        y = cy + Math.sin(rot) * radioInt;
        ctx.lineTo(x, y);
        rot += paso;
    }

    ctx.lineTo(cx, cy - radioExt);
    ctx.closePath();
    ctx.fillStyle = "#ffd166";
    ctx.shadowColor = "#ffd166";
    ctx.shadowBlur = 15;
    ctx.fill();
    ctx.shadowBlur = 0; // Reiniciar sombra para los siguientes dibujos
}

// Bucle principal de animación
function animar(tiempo) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Suelo nevado en la base
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.ellipse(200, 445, 190, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Tronco
    ctx.fillStyle = "#5c3a21";
    ctx.fillRect(180, 360, 40, 75);

    // 3. Capas de hojas del árbol (de arriba hacia abajo)
    dibujarTriangulo(200, 65, 110, 185, 290, 185, "#1b4332");
    dibujarTriangulo(200, 135, 90, 275, 310, 275, "#2d6a4f");
    dibujarTriangulo(200, 215, 70, 365, 330, 365, "#40916c");

    // 4. Estrella superior
    dibujarEstrella(200, 55, 5, 18, 8);

    // 5. Luces parpadeantes con brillo
    luces.forEach((luz, i) => {
        const intensidad = Math.sin(tiempo / 250 + i) * 0.35 + 0.65;
        ctx.globalAlpha = intensidad;
        ctx.beginPath();
        ctx.arc(luz.x, luz.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = luz.color;
        ctx.shadowColor = luz.color;
        ctx.shadowBlur = 10;
        ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // 6. Texto decorativo
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("¡Feliz Navidad!", 200, 480);

    // 7. Nieve cayendo
    ctx.fillStyle = "#ffffff";
    copos.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();

        c.y += c.vel;
        c.x += Math.sin(tiempo / 1000 + c.y / 30) * 0.3; // Ligero movimiento lateral

        if (c.y > canvas.height) {
            c.y = 0;
            c.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animar);
}

// Iniciar la animación
requestAnimationFrame(animar);