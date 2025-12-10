
// --- Lo primero: activamos el plugin ScrollTrigger para que las animaciones se activen al hacer scroll ---
gsap.registerPlugin(ScrollTrigger);

// --- Animación del Hero (lo primero que ve el usuario) ---
// Usamos un timeline para que las animaciones vayan una detrás de otra
const cabeceraTl = gsap.timeline({ defaults: { ease: "power3.out" } });

cabeceraTl
    .to(".cabecera-titulo", { opacity: 1, duration: 1, y: 0 })      // Primero aparece el título
    .to(".cabecera-subtitulo", { opacity: 1, duration: 0.8 }, "-=0.5")  // Luego el subtítulo (se solapa un poco)
    .to(".boton-cabecera", { opacity: 1, duration: 0.6 }, "-=0.3")      // Después el botón
    .to(".indicador-scroll", { opacity: 1, duration: 0.5 }, "-=0.2");   // Y por último el indicador de scroll

// --- El título de servicios aparece cuando llegas a esa sección ---
gsap.to(".titulo-seccion", {
    scrollTrigger: {
        trigger: ".titulo-seccion",
        start: "top 80%",  // Se activa cuando el elemento está al 80% de la pantalla
    },
    opacity: 1,
    duration: 0.8
});

// --- Las tarjetas entran volando desde los lados ---
// Las pares vienen de la izquierda, las impares de la derecha
const tarjetas = gsap.utils.toArray(".tarjeta");

tarjetas.forEach((tarjeta, i) => {
    const xInicio = i % 2 === 0 ? -100 : 100;  // Izquierda o derecha según el índice
    
    gsap.fromTo(tarjeta,
        { x: xInicio, opacity: 0 },
        {
            scrollTrigger: { trigger: tarjeta, start: "top 85%" },
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.15  // Cada tarjeta espera un poquito más que la anterior
        }
    );
});

// --- La sección de contacto también aparece con scroll ---
const llamadaTl = gsap.timeline({
    scrollTrigger: { trigger: ".llamada-accion", start: "top 70%" }
});

llamadaTl
    .to(".llamada-titulo", { opacity: 1, duration: 0.6 })
    .to(".llamada-texto", { opacity: 1, duration: 0.5 }, "-=0.3");

// --- El botón amarillo pulsa infinitamente para llamar la atención ---
gsap.to(".boton-llamada", {
    scale: 1.05,
    boxShadow: "0 0 30px rgba(255, 255, 255, 0.5)",
    duration: 0.8,
    repeat: -1,    // -1 significa infinito
    yoyo: true,    // Va y viene (crece y encoge)
    ease: "power1.inOut"
});

// --- El footer aparece cuando llegas abajo ---
gsap.to(".pie-pagina", {
    scrollTrigger: { trigger: ".pie-pagina", start: "top 90%" },
    opacity: 1,
    duration: 1
});

// --- ANIMACIÓN EXTRA: Las tarjetas se inclinan con el mouse ---
// Esto le da un efecto 3D muy chulo cuando pasas el ratón por encima
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("mousemove", (e) => {
        const rect = tarjeta.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;   // Posición X del mouse (de -0.5 a 0.5)
        const y = (e.clientY - rect.top) / rect.height - 0.5;   // Posición Y del mouse (de -0.5 a 0.5)
        
        gsap.to(tarjeta, {
            rotateY: x * 30,  // Gira en Y según donde esté el mouse horizontalmente
            rotateX: -y * 30, // Gira en X según donde esté el mouse verticalmente
            duration: 0.3,
            transformPerspective: 1000  // Esto hace que el 3D se vea bien
        });
    });
    
    // Cuando el mouse sale, la tarjeta vuelve a su posición normal
    tarjeta.addEventListener("mouseleave", () => {
        gsap.to(tarjeta, { rotateY: 0, rotateX: 0, duration: 0.5 });
    });
});

// --- Los iconos de redes sociales vibran con CSS (ver styles.css) ---
