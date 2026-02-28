// Año dinámico en el footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Menú hamburguesa y cierre al hacer clic
const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("is-open");
  });

  navList.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      navList.classList.remove("is-open");
    }
  });
}

// Scroll suave y enlace "volver arriba"
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      const headerOffset = 72;
      const rect = target.getBoundingClientRect();
      const scrollTop = window.scrollY || window.pageYOffset;
      const offsetTop = rect.top + scrollTop - headerOffset;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Resaltar sección activa en el menú
const navLinks = document.querySelectorAll(".nav-list a");
const sections = Array.from(document.querySelectorAll("section[id]"));

function updateActiveNav() {
  const scrollY = window.pageYOffset;
  const headerOffset = 80;

  sections.forEach((section) => {
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-list a[href="#${id}"]`);
    if (!link) return;

    const sectionTop = section.offsetTop - headerOffset - 10;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      navLinks.forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

// Marcar elementos para animar (no requiere cambios en HTML)
const elementsToAnimate = document.querySelectorAll(
  ".card, .hero-text, .hero-media, .services-grid > .card, .contact-grid > *"
);

elementsToAnimate.forEach((el, index) => {
  el.setAttribute("data-animate", "");
  el.style.transitionDelay = `${index * 40}ms`;
});

// Animaciones sutiles al hacer scroll usando IntersectionObserver
const animatedElements = document.querySelectorAll("[data-animate]");

if ("IntersectionObserver" in window && animatedElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  animatedElements.forEach((el) => observer.observe(el));
} else {
  // Si el navegador no soporta IntersectionObserver, mostrar todo sin animación
  animatedElements.forEach((el) => el.classList.add("is-visible"));
}

// Animación de texto tipo máquina de escribir (Typewriter)
const typeWriterEl = document.getElementById("typewriter");
if (typeWriterEl) {
  const text = typeWriterEl.textContent;
  typeWriterEl.textContent = "";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      typeWriterEl.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 40);
    }
  }
  // Añadir un pequeño retraso antes de empezar
  setTimeout(typeWriter, 500);
}

// Modales (abrir / cerrar)
const modalTriggers = document.querySelectorAll("[data-open-modal]");
const modals = document.querySelectorAll(".modal");

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeModals() {
  modals.forEach((modal) => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

modalTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const id = trigger.getAttribute("data-open-modal");
    if (id) openModal(id);
  });
});

modals.forEach((modal) => {
  modal.addEventListener("click", (event) => {
    const target = event.target;
    if (
      target.hasAttribute("data-close-modal") ||
      target.classList.contains("modal")
    ) {
      closeModals();
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModals();
  }
});

// Validación sencilla del formulario y simulación de envío
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("form-success");

function setFieldError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (!field || !errorEl) return;

  errorEl.textContent = message || "";
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = contactForm.nombre.value.trim();
    const email = contactForm.email.value.trim();
    const mensaje = contactForm.mensaje.value.trim();

    let isValid = true;

    if (!nombre) {
      setFieldError("nombre", "Por favor, escribe tu nombre.");
      isValid = false;
    } else {
      setFieldError("nombre", "");
    }

    if (!email) {
      setFieldError("email", "Por favor, escribe tu correo.");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setFieldError("email", "Escribe un correo electrónico válido.");
      isValid = false;
    } else {
      setFieldError("email", "");
    }

    if (!mensaje) {
      setFieldError("mensaje", "Cuéntame brevemente en qué necesitas apoyo.");
      isValid = false;
    } else {
      setFieldError("mensaje", "");
    }

    if (!isValid) {
      successMessage.textContent = "";
      return;
    }

    // Simulación de envío (se podría conectar a backend o servicio de correo)
    successMessage.textContent =
      "Gracias por tu mensaje. Me pondré en contacto contigo pronto.";
    contactForm.reset();
  });
}

