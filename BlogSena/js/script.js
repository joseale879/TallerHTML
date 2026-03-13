/**
 * Script principal para la funcionalidad de la página web.
 * Maneja el menú hamburguesa, validación de formularios, botones de ayuda,
 * scroll to top y resumen de formulario.
 */

// Espera a que cargue toda la página
document.addEventListener("DOMContentLoaded", function() {

    // ================================================
    // MENU HAMBURGUESA
    // ================================================

    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    // Alternar menú al hacer clic en el botón
    botonMenu.addEventListener("click", function() {
        menu.classList.toggle("activo");
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener("click", function(event) {
        if (!menu.contains(event.target) && !botonMenu.contains(event.target)) {
            menu.classList.remove("activo");
        }
    });

    // Cerrar menú al presionar Escape
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            menu.classList.remove("activo");
        }
    });

    // ================================================
    // VALIDACIÓN DE FORMULARIO
    // ================================================

    const formulario = document.querySelector("form");
    const mensaje = document.getElementById("mensaje");

    if (formulario) {
        formulario.addEventListener("submit", function(e) {
            e.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();
            const contrasena = document.getElementById("contrasena").value.trim();

            if (nombre === "" || email === "" || contrasena === "") {
                mensaje.textContent = "⚠️ Debes completar los campos obligatorios.";
                mensaje.style.color = "red";
            } else {
                mensaje.textContent = "✅ Formulario enviado correctamente.";
                mensaje.style.color = "green";
            }
        });
    }

    // ================================================
    // BOTÓN DE AYUDA
    // ================================================

    const btnAyuda = document.getElementById("btnAyuda");

    if (btnAyuda) {
        btnAyuda.addEventListener("click", function() {
            alert(
                "Completa el formulario con tus datos.\n\n" +
                "- Escribe tu nombre completo\n" +
                "- Ingresa un correo válido\n" +
                "- Crea una contraseña segura\n\n" +
                "Luego presiona el botón enviar."
            );
        });
    }

    // ================================================
    // BOTÓN SUBIR ARRIBA
    // ================================================

    const btnArriba = document.getElementById("btnArriba");

    if (btnArriba) {
        // Mostrar/ocultar botón según el scroll
        window.addEventListener("scroll", function() {
            if (window.scrollY > 300) {
                btnArriba.style.display = "block";
            } else {
                btnArriba.style.display = "none";
            }
        });

        // Scroll suave al hacer clic
        btnArriba.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ================================================
    // RESUMEN COMPLETO DEL FORMULARIO
    // ================================================

    const resumen = document.getElementById("resumenFormulario");
    const cerrarResumen = document.getElementById("cerrarResumen");

    if (formulario) {
        formulario.addEventListener("submit", function(e) {
            e.preventDefault();

            // Capturar valores del formulario
            const nombre = document.getElementById("nombre").value;
            const email = document.getElementById("email").value;
            const contrasena = document.getElementById("contrasena").value;
            const edad = document.getElementById("edad").value;
            const fecha = document.getElementById("fecha").value;
            const comentario = document.getElementById("comentario").value;
            const pais = document.getElementById("pais").value;
            const archivo = document.getElementById("archivo").files[0];

            // Obtener género seleccionado
            let genero = document.querySelector('input[name="genero"]:checked');
            genero = genero ? genero.parentElement.textContent.trim() : "No seleccionado";

            // Obtener intereses seleccionados
            let interesesSeleccionados = [];
            document.querySelectorAll('input[type="checkbox"]:checked').forEach(function(c) {
                interesesSeleccionados.push(c.parentElement.textContent.trim());
            });

            // Mostrar datos en el resumen
            document.getElementById("rNombre").textContent = nombre;
            document.getElementById("rEmail").textContent = email;
            document.getElementById("rContrasena").textContent = contrasena;
            document.getElementById("rEdad").textContent = edad;
            document.getElementById("rFecha").textContent = fecha;
            document.getElementById("rGenero").textContent = genero;
            document.getElementById("rIntereses").textContent = interesesSeleccionados.join(", ");
            document.getElementById("rComentarios").textContent = comentario;
            document.getElementById("rPais").textContent = pais;
            document.getElementById("rArchivo").textContent = archivo ? archivo.name : "Ninguno";

            // Mostrar ventana modal
            resumen.style.display = "block";
        });
    }

    // ================================================
    // OCULTAR/MOSTRAR NAVBAR AL SCROLL
    // ================================================

    let ultimoScroll = 0;
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", function() {
        let scrollActual = window.pageYOffset;

        if (scrollActual > ultimoScroll) {
            // Bajando: ocultar navbar
            navbar.classList.add("oculto");
        } else {
            // Subiendo: mostrar navbar
            navbar.classList.remove("oculto");
        }

        ultimoScroll = scrollActual;
    });

});