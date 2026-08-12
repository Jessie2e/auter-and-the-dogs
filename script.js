const header = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const year = document.getElementById("year");
const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");


/* ========================================
   CURRENT YEAR
======================================== */

if (year) {
  year.textContent = new Date().getFullYear();
}


/* ========================================
   HEADER SCROLL
======================================== */

function updateHeader() {
  if (!header) return;

  header.classList.toggle(
    "scrolled",
    window.scrollY > 18
  );
}

updateHeader();

window.addEventListener(
  "scroll",
  updateHeader,
  { passive: true }
);


/* ========================================
   MOBILE MENU
======================================== */

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {
    const isOpen =
      mainNav.classList.toggle("active");

    menuToggle.classList.toggle(
      "active",
      isOpen
    );

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? "Close navigation"
        : "Open navigation"
    );

    document.body.classList.toggle(
      "menu-open",
      isOpen
    );
  });


  mainNav
    .querySelectorAll("a")
    .forEach((link) => {

      link.addEventListener("click", () => {
        mainNav.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation"
        );

        document.body.classList.remove(
          "menu-open"
        );
      });

    });
}


/* ========================================
   HERO CIRCLE ORBITS
======================================== */

const hero =
  document.querySelector(".hero");

const heroBrand =
  document.querySelector(".hero-brand");

let heroScrollTicking = false;


function updateHeroCircles() {

  if (!hero || !heroBrand) return;


  /* Respect reduced-motion accessibility */

  const reduceMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

  if (reduceMotion) return;


  const rect =
    hero.getBoundingClientRect();


  /* =====================================
     SCROLL PROGRESS

     0 = top of hero
     1 = hero has scrolled away
  ===================================== */

  const progress = Math.max(
    0,
    Math.min(
      1,
      -rect.top / rect.height
    )
  );


  
/* ========================================
   ORBIT TEST — INTENTIONALLY OBVIOUS
======================================== */

/*
  6 * PI = 3 complete orbits
  while scrolling through the hero.
*/
const orbitAngle =
  progress * Math.PI * 6;


/* =====================================
   LARGE CIRCLE
   STARTS AT: -90, -100

   Tight clockwise orbit.
===================================== */

const ringOneStartX = -50;
const ringOneStartY = -100;

const ringOneRadius = 10;

const ringOneX =
  ringOneStartX +
  (Math.cos(orbitAngle) - 1) *
  ringOneRadius;

const ringOneY =
  ringOneStartY -
  Math.sin(orbitAngle) *
  ringOneRadius;


/* =====================================
   SMALL CIRCLE
   STARTS AT: 97, -15

   Tight counter-clockwise orbit.
===================================== */

const ringTwoStartX = 97;
const ringTwoStartY = -30;

const ringTwoRadius = 20;

const ringTwoX =
  ringTwoStartX +
  (Math.cos(orbitAngle) - 1) *
  ringTwoRadius;

const ringTwoY =
  ringTwoStartY +
  Math.sin(orbitAngle) *
  ringTwoRadius;
  /* =====================================
     SEND POSITIONS TO CSS
  ===================================== */

  heroBrand.style.setProperty(
    "--ring-one-x",
    `${ringOneX}px`
  );

  heroBrand.style.setProperty(
    "--ring-one-y",
    `${ringOneY}px`
  );

  heroBrand.style.setProperty(
    "--ring-two-x",
    `${ringTwoX}px`
  );

  heroBrand.style.setProperty(
    "--ring-two-y",
    `${ringTwoY}px`
  );


  heroScrollTicking = false;
}


/* ========================================
   RUN ORBITS WHILE SCROLLING
======================================== */

window.addEventListener(
  "scroll",
  () => {

    if (!heroScrollTicking) {

      window.requestAnimationFrame(
        updateHeroCircles
      );

      heroScrollTicking = true;
    }

  },
  { passive: true }
);


/* Establish initial circle positions */

updateHeroCircles();


/* ========================================
   TEMP FORM BEHAVIOR

   Prevent submission until Tracey's real
   Formspree endpoint has been added.
======================================== */

if (bookingForm) {

  bookingForm.addEventListener(
    "submit",
    (event) => {

      const action =
        bookingForm.getAttribute("action");


      if (!action || action === "#") {

        event.preventDefault();


        if (formStatus) {

          formStatus.textContent =
            "Form is ready visually — add Tracey's Formspree endpoint before launch.";

        }
      }

    }
  );
}