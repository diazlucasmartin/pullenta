"use strict";

/**
 * Lógica creada con la ayuda de ChatGPT

 Este archivo maneja:
 - Eventos de interacción (clicks en botones y links)
 - Apertura/cierre del navbar (menú de navegación)
 - Activación del header sticky y botón "volver arriba" al hacer scroll
 */

/**
 * Agregar evento a un elemento o múltiples elementos
 *
 * @param {Element|NodeList} elem - Elemento(s) al que agregar el evento
 * @param {string} type - Tipo de evento (click, scroll, etc.)
 * @param {Function} callback - Función a ejecutar cuando se dispara el evento
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    // si es más de un elemento (NodeList)
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    // si es un solo elemento
    elem.addEventListener(type, callback);
  }
};

// Toggle del menú de navegación (navbar)
const navbar = document.querySelector("[data-navbar]"); // menú principal
const navTogglers = document.querySelectorAll("[data-nav-toggler]"); // botones para abrir/cerrar navbar
const navLinks = document.querySelectorAll("[data-nav-link]"); // links dentro del menú

// Función para abrir/cerrar el menú
const toggleNavbar = function () {
  navbar.classList.toggle("active");
};

// Agrega evento click a todos los togglers para abrir/cerrar navbar
addEventOnElem(navTogglers, "click", toggleNavbar);

// Función para cerrar el menú al hacer clic en un link
const closeNavbar = function () {
  navbar.classList.remove("active");
};

// Agrega evento click a todos los links del menú para cerrarlo
addEventOnElem(navLinks, "click", closeNavbar);

// Activar header y botón "volver arriba" al hacer scroll
const header = document.querySelector("[data-header]"); // header principal
const backTopBtn = document.querySelector("[data-back-top-btn]"); // botón de scroll top

// Escucha el scroll de la ventana
window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    // si se hizo scroll de 100px o más
    header.classList.add("active"); // agrega clase active al header
    backTopBtn.classList.add("active"); // muestra el botón de volver arriba
  } else {
    // si estamos en la parte superior
    header.classList.remove("active"); // quita la clase active del header
    backTopBtn.classList.remove("active"); // oculta el botón
  }
});
