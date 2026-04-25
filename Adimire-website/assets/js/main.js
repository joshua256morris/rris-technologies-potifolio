/* ============================================================
   main.js — SITE INTERACTIONS
   ============================================================ */

/* ── Scroll Reveal Animation ──────────────────────────────── */
// Watches elements with class="reveal" and fades them in
// when they enter the viewport.

const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger each element by 100ms for a cascade effect
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

reveals.forEach(el => revealObserver.observe(el));


/* ── Active Nav Link Highlight ────────────────────────────── */
// Highlights the nav link matching the current section
// as the user scrolls down the page.

const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));


/* ── Smooth Nav Background on Scroll ─────────────────────── */
// Makes the nav slightly more opaque once the user scrolls
// past the hero so text stays readable.

const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    nav.style.background = 'rgba(13,15,18,0.98)';
  } else {
    nav.style.background = 'rgba(13,15,18,0.92)';
  }
});

/* ── Course Detail Dialog & Registration ─────────────────── */
const registrationPhone = '256764455784';
const registrationEmail = 'morrisgallery7@gmail.com';

const courseData = {
  forklift: {
    category: 'Material Handling',
    title: 'Forklift & Warehouse Equipment',
    image: 'assets/images/course-forklift.jpg',
    desc: 'Hands-on forklift and warehouse equipment training that prepares learners for practical, safe operation in logistics, warehousing, and industrial settings.',
    impact: 'Graduates gain confidence in material handling workflows, reduce workplace incidents, and open pathways into logistics, warehousing, and mining support roles.',
    benefits: 'Certification, machine competence, safety culture, and faster entry into high-demand operational roles.'
  },
  dumptruck: {
    category: 'Mining & Earthmoving',
    title: 'Dump Trucks & Excavators',
    image: 'assets/images/course-dumptruck.jpg',
    desc: 'A practical programme for heavy vehicle operation, including dump trucks and excavators used in mining and earthmoving industries.',
    impact: 'Learners build real-world capacity for mining site work, boosting employability while reducing equipment downtime and increasing on-site productivity.',
    benefits: 'Competency certification, supervisory readiness, and improved confidence operating large mining machinery.'
  },
  crane: {
    category: 'Lifting & Rigging',
    title: 'Cranes & Rigging',
    image: 'assets/images/course-crane.jpg',
    desc: 'Training in safe lifting, crane operation, and rigging best practices for construction, mining, and maintenance projects.',
    impact: 'Participants learn to manage risk, protect people and assets, and carry out lifting tasks with precision and compliance.',
    benefits: 'Rigging skills, crane operation licensing preparation, and safer heavy lifting on site.'
  },
  construction: {
    category: 'Construction',
    title: 'Graders, Rollers & Bulldozers',
    image: 'assets/images/course-construction.jpg',
    desc: 'Practical instruction in earthmoving and construction machinery, focusing on graders, rollers, bulldozers, and road preparation equipment.',
    impact: 'Graduates gain the skills to support infrastructure projects, roadworks and site preparation with safe, efficient machine handling.',
    benefits: 'Site-ready competence, better job prospects in construction, and certified equipment operation.'
  },
  welding: {
    category: 'Artisan Trades',
    title: 'Welding, Electrical & Plumbing',
    image: 'assets/images/course-welding.jpg',
    desc: 'A blended artisan course that covers essential welding, electrical safety, and basic plumbing competencies for trade environments.',
    impact: 'Learners become more versatile on project teams, contributing to construction, maintenance and fabrication work with greater technical confidence.',
    benefits: 'Trade-ready skills, multi-disciplinary competence, and stronger pathways into artisan occupations.'
  },
  safety: {
    category: 'Safety & Compliance',
    title: 'Health, Safety & First Aid',
    image: 'assets/images/course-safety.jpg',
    desc: 'Comprehensive safety and first aid training designed to embed a workplace safety mindset across all industrial environments.',
    impact: 'Participants leave ready to protect colleagues, ensure regulatory compliance, and respond quickly to on-site incidents.',
    benefits: 'Safety leadership, first aid preparedness, and improved career resilience in any operational field.'
  }
};

const courseCards = document.querySelectorAll('.course-card[data-course-id]');
const courseModal = document.getElementById('courseModal');
const registerModal = document.getElementById('registerModal');
const modalImage = document.querySelector('.modal-image');
const modalCat = document.querySelector('.modal-cat');
const modalTitle = document.querySelector('.modal-title');
const modalDesc = document.querySelector('.modal-desc');
const modalImpact = document.querySelector('.modal-impact');
const modalBenefits = document.querySelector('.modal-benefits');
const formCourse = document.getElementById('formCourse');
const courseNameField = document.getElementById('courseNameField');
const registrationForm = document.getElementById('registrationForm');

function openCourseModal(courseId) {
  const course = courseData[courseId];
  if (!course) return;

  modalImage.src = course.image;
  modalImage.alt = `${course.title} image`;
  modalCat.textContent = course.category;
  modalTitle.textContent = course.title;
  modalDesc.textContent = course.desc;
  modalImpact.textContent = course.impact;
  modalBenefits.textContent = course.benefits;
  formCourse.value = course.title;
  courseNameField.value = course.title;

  courseModal.classList.remove('modal-hidden');
  document.body.style.overflow = 'hidden';
}

function openRegistrationModal(courseName = 'General Enrolment') {
  formCourse.value = courseName;
  courseNameField.value = courseName;
  registerModal.classList.remove('modal-hidden');
  courseModal.classList.add('modal-hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.add('modal-hidden');
  document.body.style.overflow = '';
}

courseCards.forEach(card => {
  card.addEventListener('click', () => openCourseModal(card.dataset.courseId));
});

const modalCloseButtons = document.querySelectorAll('.modal-close');
modalCloseButtons.forEach(button => {
  button.addEventListener('click', () => {
    const modal = button.closest('.overlay');
    if (modal) closeModal(modal);
  });
});

courseModal.addEventListener('click', (event) => {
  if (event.target === courseModal) closeModal(courseModal);
});

registerModal.addEventListener('click', (event) => {
  if (event.target === registerModal) closeModal(registerModal);
});

const navEnrollButtons = document.querySelectorAll('.enroll-trigger');
navEnrollButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    openRegistrationModal('General Enrolment');
  });
});

const enrollNowButtons = document.querySelectorAll('.enroll-now');
enrollNowButtons.forEach(button => {
  button.addEventListener('click', () => {
    const courseName = formCourse.value || 'Selected Course';
    openRegistrationModal(courseName);
  });
});

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(registrationForm);
  const firstName = formData.get('firstName').trim();
  const lastName = formData.get('lastName').trim();
  const email = formData.get('email').trim();
  const phone = formData.get('phone').trim();
  const courseName = formData.get('courseName').trim();
  const message = formData.get('message').trim();

  if (!firstName || !lastName || !email || !phone) {
    alert('Please fill in all required fields before sending your registration.');
    return;
  }

  const summary = `Adimire Registration Summary:%0A%0A` +
    `Course: ${courseName}%0A` +
    `Name: ${firstName} ${lastName}%0A` +
    `Email: ${email}%0A` +
    `Phone: ${phone}%0A` +
    `Message: ${message || 'No additional message'}%0A%0A` +
    `Sent via Adimire website registration.`;

  const whatsappUrl = `https://wa.me/${registrationPhone}?text=${encodeURIComponent(summary)}`;
  const mailtoLink = `mailto:${registrationEmail}?subject=${encodeURIComponent('Adimire Course Registration: ' + courseName)}&body=${encodeURIComponent(
    `Course: ${courseName}\n` +
    `Name: ${firstName} ${lastName}\n` +
    `Email: ${email}\n` +
    `Phone: ${phone}\n` +
    `Message: ${message || 'No additional message'}\n\n` +
    `This registration was submitted through the Adimire website.`
  )}`;

  closeModal(registerModal);
  alert('Thank you! Your registration details are being prepared for WhatsApp and email.');
  window.open(whatsappUrl, '_blank');
  window.open(mailtoLink);
});
