// Mensaje de bienvenida
console.log("Página cargada correctamente");

// Efecto al hacer clic en el botón
const boton = document.querySelector(".btn");

if (boton) {
    boton.addEventListener("click", () => {
        alert("¡Gracias por visitar nuestro sitio web!");
    });
}

// Menú activo al desplazarse
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#003d80";
    } else {
        header.style.background = "#0056b3";
    }
});

// Validación básica del formulario
const formulario = document.querySelector("form");

if (formulario) 
    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.querySelector('input[type="text"]').value;
        const correo = document.querySelector('input[type="email"]').value;

        if (nombre === "" || correo === "") {
            alert("Por favor completa todos los campos.");
            return;
        }

        alert(`Gracias ${nombre}, hemos recibido tu mensaje.`);
        formulario.reset();
    });