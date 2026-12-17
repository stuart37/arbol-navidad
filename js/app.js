const canvas = document.getElementById("arbolCanvas");
const ctx = canvas.getContext("2d");

// Nombre que se pedirá al visitante antes de mostrar el árbol
let nombre = "";

// Los 5 mensajes. {nombre} se sustituye por el nombre escrito.
const mensajes = [
    {
        icono: "🎄",
        texto: "¡Feliz Navidad, {nombre}! Gracias por estar presente y hacer más bonitos los días compartidos. Que estas fiestas te abracen con calma, amor del bueno y recuerdos que te acompañen siempre."
    },
    {
        icono: "💌",
        texto: "{nombre}, te deseo una Navidad llena de paz en el corazón y momentos sinceros con quienes más quieres. Que nunca te falten motivos para sonreír ni personas que te recuerden lo valioso que eres."
    },
    {
        icono: "❄️",
        texto: "¡Felices fiestas, {nombre}! Que esta Navidad te regale el descanso que mereces, la calidez de un buen abrazo y la certeza de que todo lo bonito está por llegar."
    },
    {
        icono: "🌟",
        texto: "{nombre}, que la luz de estas fiestas ilumine cada rincón de tu vida y te llene de gratitud por lo vivido. Gracias por tu cariño y tu compañía; te mereces una Navidad verdaderamente especial."
    },
    {
        icono: "🎁",
        texto: "¡Feliz Navidad, {nombre}! Que estos días sean un refugio de alegría, serenidad y esperanza. Que la magia de compartir te acompañe hoy y durante todo el año que comienza."
    }
];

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

// Función para dibujar un muñeco de nieve (hombre o mujer)
function dibujarMuneco(cx, baseY, esMujer) {
    const direccion = esMujer ? -1 : 1; // se miran el uno al otro

    // Tres bolas de nieve, de abajo hacia arriba
    [[baseY, 18], [baseY - 23, 14], [baseY - 40, 11]].forEach(([y, r]) => {
        ctx.beginPath();
        ctx.arc(cx, y, r, 0, Math.PI * 2);
        ctx.fillStyle = "#f8fafc";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#cbd5e1";
        ctx.stroke();
    });

    // Ojos
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(cx - 4, baseY - 43, 1.6, 0, Math.PI * 2);
    ctx.arc(cx + 4, baseY - 43, 1.6, 0, Math.PI * 2);
    ctx.fill();

    // Nariz de zanahoria apuntando hacia la pareja
    ctx.fillStyle = "#ff9f1c";
    ctx.beginPath();
    ctx.moveTo(cx + direccion * 2, baseY - 40);
    ctx.lineTo(cx + direccion * 12, baseY - 39);
    ctx.lineTo(cx + direccion * 2, baseY - 37);
    ctx.closePath();
    ctx.fill();

    // Sonrisa
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, baseY - 39, 5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Botones
    ctx.fillStyle = "#334155";
    [baseY - 10, baseY - 18].forEach(y => {
        ctx.beginPath();
        ctx.arc(cx, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
    });

    // Bufanda (azul para él, rosa para ella)
    ctx.fillStyle = esMujer ? "#ff66b3" : "#4da6ff";
    ctx.fillRect(cx - 12, baseY - 31, 24, 5);
    ctx.fillRect(cx + direccion * 5, baseY - 28, 5, 12);

    // Sombrero
    if (esMujer) {
        ctx.fillStyle = "#ff4d6d";
        ctx.beginPath();
        ctx.arc(cx, baseY - 50, 12, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cx + 11, baseY - 50, 4, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(cx - 9, baseY - 62, 18, 14);
        ctx.fillRect(cx - 14, baseY - 49, 28, 4);
        ctx.fillStyle = "#ff4d4d";
        ctx.fillRect(cx - 9, baseY - 52, 18, 3);
    }
}

// Bucle principal de animación
function animar(tiempo) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Suelo nevado en la base
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.ellipse(200, 437, 190, 22, 0, 0, Math.PI * 2);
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

    // 6. Muñecos de nieve abrazados junto al árbol
    dibujarMuneco(292, 430, false); // hombre
    dibujarMuneco(332, 430, true);  // mujer

    // Brazos: los de dentro se cruzan en el abrazo, los de fuera saludan
    ctx.strokeStyle = "#8b5a2b";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(306, 407); ctx.lineTo(326, 401); // brazo del hombre
    ctx.moveTo(318, 407); ctx.lineTo(298, 401); // brazo de la mujer
    ctx.moveTo(278, 407); ctx.lineTo(266, 398);
    ctx.moveTo(346, 407); ctx.lineTo(358, 398);
    ctx.stroke();
    ctx.lineCap = "butt";

    // 7. Texto decorativo con el nombre del visitante
    const texto = `¡Feliz Navidad, ${nombre}!`;
    let tamano = 27;
    ctx.font = `${tamano}px "Great Vibes", "Brush Script MT", cursive`;
    const anchoTexto = ctx.measureText(texto).width;
    if (anchoTexto > 360) {
        tamano = Math.max(16, Math.floor(tamano * 360 / anchoTexto));
        ctx.font = `${tamano}px "Great Vibes", "Brush Script MT", cursive`;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.fillText(texto, 200, 482);

    // 8. Nieve cayendo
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

// ---- Pantalla de entrada: el árbol no empieza hasta que haya nombre ----
const modal = document.getElementById("modalNombre");
const form = document.getElementById("formNombre");
const input = document.getElementById("inputNombre");
const error = document.getElementById("errorNombre");
const firma = document.getElementById("firma");

// ---- Tarjeta del mensaje aleatorio ----
const tarjetaMensaje = document.getElementById("mensaje");
const textoMensaje = document.getElementById("textoMensaje");
const iconoMensaje = document.getElementById("iconoMensaje");

// Se elige uno al azar una sola vez por carga de página
function elegirMensaje() {
    const seleccionado = mensajes[Math.floor(Math.random() * mensajes.length)];
    iconoMensaje.textContent = seleccionado.icono;
    textoMensaje.textContent = seleccionado.texto.replace(/\{nombre\}/g, nombre);
    tarjetaMensaje.hidden = false;
}

input.focus();

input.addEventListener("input", () => {
    error.textContent = "";
});

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valor = input.value.trim();
    if (valor === "") {
        error.textContent = "🥺 Escribe tu nombre para poder continuar...";
        input.focus();
        return;
    }

    nombre = valor;
    error.textContent = "";
    modal.classList.add("oculto");
    input.blur();

    // La firma aparece recién después de validar el nombre
    firma.hidden = false;

    // Mensaje al azar, ya con el nombre puesto
    elegirMensaje();

    // Recién aquí arranca la animación, ya con el nombre guardado
    requestAnimationFrame(animar);
});