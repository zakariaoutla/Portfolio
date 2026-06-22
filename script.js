/* ══════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Importer dans index.html avec :
   <script src="script.js"></script>  (avant </body>)
══════════════════════════════════════════════════════ */

/* ══════════════════════════════════════
   1. MENU HAMBURGER (Responsive)
══════════════════════════════════════ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Fermer le menu quand on clique sur un lien
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ══════════════════════════════════════
   2. LIEN ACTIF DANS LA NAV (au scroll)
══════════════════════════════════════ */
const sections     = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  let current = '';

  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });

  navLinkItems.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', setActiveNav, { passive: true });

/* ══════════════════════════════════════
   3. ANIMATIONS FADE-UP (IntersectionObserver)
   — Apparition des éléments au scroll
   — Déclenche aussi les barres de progression
══════════════════════════════════════ */
const fadeElements = document.querySelectorAll('.fade-up');

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Ajoute la classe visible → déclenche la transition CSS
      entry.target.classList.add('visible');

      // Si l'élément contient des barres de compétences → les animer
      entry.target.querySelectorAll('.skill-bar-fill[data-width]').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.12 });

fadeElements.forEach(el => scrollObserver.observe(el));

/* ══════════════════════════════════════
   4. BOUTON RETOUR EN HAUT
══════════════════════════════════════ */
const backTopBtn = document.getElementById('back-top');

window.addEventListener('scroll', () => {
  // Afficher le bouton après 400px de défilement
  backTopBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

backTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════════════════
   5. EFFET TYPING (Titre professionnel)
══════════════════════════════════════ */
const roles = [
  'Développeur Full Stack',
  "Créateur d'interfaces UI",
  'Passionné du Web',
  'Problem Solver'
];

let roleIndex = 0;
let charIndex  = 0;
let isDeleting = false;

const roleElement = document.getElementById('typedRole');

function typeRole() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    // Écrire lettre par lettre
    roleElement.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      // Pause avant d'effacer
      setTimeout(() => {
        isDeleting = true;
        typeRole();
      }, 2000);
      return;
    }
  } else {
    // Effacer lettre par lettre
    roleElement.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }

  // Vitesse : plus rapide à l'effacement
  const speed = isDeleting ? 50 : 80;
  setTimeout(typeRole, speed);
}

// Lancer l'animation
typeRole();

/* ══════════════════════════════════════
   6. VALIDATION DU FORMULAIRE DE CONTACT
══════════════════════════════════════ */
const submitBtn = document.getElementById('submitBtn');

/**
 * Vérifie le format d'un email
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Affiche ou cache un message d'erreur sous un champ
 * @param {string} inputId  - id du champ input/textarea
 * @param {string} errorId  - id du <span> d'erreur
 * @param {boolean} hasError - true = afficher l'erreur
 * @returns {boolean} - true si valide (pas d'erreur)
 */
function showError(inputId, errorId, hasError) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  input.classList.toggle('error', hasError);
  error.classList.toggle('show', hasError);

  return !hasError; // retourne true si valide
}

// Clic sur le bouton Envoyer
submitBtn.addEventListener('click', () => {
  const name  = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg   = document.getElementById('message').value.trim();

  // Validation de chaque champ
  const nameOk  = showError('name',    'nameError',  name.length < 2);
  const emailOk = showError('email',   'emailError', !isValidEmail(email));
  const msgOk   = showError('message', 'msgError',   msg.length < 10);

  // Si tout est valide → simuler l'envoi
  if (nameOk && emailOk && msgOk) {
    submitBtn.textContent = 'Envoi en cours…';
    submitBtn.disabled    = true;

    setTimeout(() => {
      document.getElementById('contactForm').style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    }, 1200);
  }
});

// Effacer l'erreur dès que l'utilisateur retape
['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById(id).classList.remove('error');

    // Cibler le bon span d'erreur selon le champ
    const errorMap = {
      name:    'nameError',
      email:   'emailError',
      message: 'msgError'
    };
    document.getElementById(errorMap[id]).classList.remove('show');
  });
});

/* ══════════════════════════════════════
   7. ANNÉE DYNAMIQUE (footer)
══════════════════════════════════════ */
document.getElementById('year').textContent = new Date().getFullYear();
