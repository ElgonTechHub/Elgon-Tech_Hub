// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  removeAIChartButtons();
  setupEventListeners();
  initializeAnimations();
  initializeNewsManagement();
  setupCourseForm();
  setupJobForm();
  try { if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js'); } } catch {}
  // Sync header height CSS var used for offsetting content/anchors
  try { syncHeaderHeight(); } catch {}
});

// ---------- Core UI ----------
function initializeApp() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function removeAIChartButtons() {
  try {
    const removeCandidate = (el) => {
      if (!el) return;
      const txt = (el.textContent || '').trim().toLowerCase();
      const isAIChart = el.matches('[data-action="openAIChart"], .open-ai-chart, .ai-chart-fab') || txt === 'ai chart' || txt.includes('ai') && txt.includes('chart');
      if (isAIChart && el.parentElement) el.parentElement.removeChild(el);
    };
    document.querySelectorAll('[data-action="openAIChart"], .open-ai-chart, .ai-chart-fab, button, a').forEach(removeCandidate);

    // Observe future DOM mutations to remove late-added buttons
    if (!window.__aiChartObserverAttached) {
      const obs = new MutationObserver((mutations) => {
        mutations.forEach((m) => {
          m.addedNodes && m.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            if (node.matches && (node.matches('[data-action="openAIChart"], .open-ai-chart, .ai-chart-fab') || /\bopen-ai-chart\b|\bai-chart-fab\b/.test(node.className || ''))) {
              removeCandidate(node);
            }
            node.querySelectorAll && node.querySelectorAll('[data-action="openAIChart"], .open-ai-chart, .ai-chart-fab, button, a').forEach(removeCandidate);
          });
        });
      });
      obs.observe(document.documentElement || document.body, { childList: true, subtree: true });
      window.__aiChartObserverAttached = true;
    }
  } catch {}
}

// AI Chart floating button removed

function setupEventListeners() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      if (navLinks) navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
      try { syncHeaderHeight(); } catch {}
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', handleContactForm);

  const registrationForm = document.getElementById('registrationForm');
  if (registrationForm) registrationForm.addEventListener('submit', handleRegistrationForm);

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) newsletterForm.addEventListener('submit', handleNewsletterForm);

  initializeSearch();
  initializeTooltips();
  initializeCourseFilter();
  initializeNewsFilter();
  document.addEventListener('keydown', handleKeyboardNavigation);

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks) navLinks.classList.remove('active');
      if (navToggle) navToggle.classList.remove('active');
    });
  });

  // Ensure Upcoming Events Register buttons always open the registration form
  document.addEventListener('click', (evt) => {
    const btn = evt.target && evt.target.closest('.event-actions .btn.btn-primary');
    if (!btn) return;
    evt.preventDefault();

    let eventId = null;
    const parent = btn.parentElement;
    const detailsBtn = parent && parent.querySelector('button[onclick^="viewEventDetails"]');
    if (detailsBtn) {
      const m = detailsBtn.getAttribute('onclick').match(/viewEventDetails\('([^']+)'\)/);
      if (m) eventId = m[1];
    }
    if (!eventId) {
      const on = btn.getAttribute('onclick');
      if (on) {
        const m2 = on.match(/registerEvent\('([^']+)'\)/);
        if (m2) eventId = m2[1];
      }
    }
    registerEvent(eventId || 'event');
  });

  // AI chart button handler removed

  // Delegated handler: User portal button
  document.addEventListener('click', (evt) => {
    const portalBtn = evt.target && (evt.target.closest('[data-action="openUserPortal"]') || evt.target.closest('.open-user-portal'));
    if (!portalBtn) return;
    evt.preventDefault();
    if (typeof openUserPortal === 'function') {
      openUserPortal();
    } else {
      showNotification('User Portal coming soon!', 'info');
    }
  });
  window.addEventListener('resize', () => { try { syncHeaderHeight(); } catch {} }, { passive: true });
  window.addEventListener('orientationchange', () => { try { syncHeaderHeight(); } catch {} });
}

function initializeAnimations() {
  if ('IntersectionObserver' in window) {
    setupIntersectionAnimations();
    // Disable scroll-based animation if observer is available
    try { window.removeEventListener('scroll', requestTick); } catch (e) {}
  } else {
    animateOnScroll();
  }
}

function animateOnScroll() {
  const elements = document.querySelectorAll('.service-card, .feature, .portfolio-item, .contact-item, .news-item');
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 150) el.classList.add('animate');
  });
}
function setupIntersectionAnimations() {
  const elements = document.querySelectorAll('.service-card, .feature, .portfolio-item, .contact-item, .news-item');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        obs.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -150px 0px', threshold: 0 });
  elements.forEach(el => observer.observe(el));
}
let ticking = false;
function requestTick() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    animateOnScroll();
    ticking = false;
  });
}
window.addEventListener('scroll', requestTick, { passive: true });

// Keep CSS variable --header-height in sync with actual header size
function syncHeaderHeight() {
  const header = document.querySelector('.header');
  if (!header) return;
  const rect = header.getBoundingClientRect();
  const height = Math.max(0, Math.round(rect.height));
  document.documentElement.style.setProperty('--header-height', height + 'px');
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
    const navLinks = document.querySelector('.nav-links');
    const navToggle = document.querySelector('.nav-toggle');
    if (navLinks) navLinks.classList.remove('active');
    if (navToggle) navToggle.classList.remove('active');
  }
}

// ---------- Forms ----------
function getApiBase() {
  const port = String(window.location.port || '');
  if (port === '5050') return '';
  return 'http://localhost:5050';
}
async function postJson(path, body) {
  const base = getApiBase();
  const res = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok || (data && data.ok === false)) {
    const msg = (data && (data.error || data.message)) || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

async function handleContactForm(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const errors = validateForm(data);
  if (errors.length) return showNotification(errors.join('<br>'), 'error');
  try {
    await postJson('/api/contact', data);
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    event.target.reset();
  } catch (err) {
    showNotification(String(err && err.message ? err.message : 'Failed to send message.'), 'error');
  }
}

async function handleRegistrationForm(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const errors = validateForm(data);
  if (errors.length) return showNotification(errors.join('<br>'), 'error');
  try {
    await postJson('/api/registration', data);
    showNotification('Registration submitted successfully!', 'success');
    event.target.reset();
  } catch (err) {
    showNotification(String(err && err.message ? err.message : 'Registration failed.'), 'error');
  }
}

async function handleNewsletterForm(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  if (!data.email || !isValidEmail(data.email)) return showNotification('Please enter a valid email address.', 'error');
  try {
    await postJson('/api/newsletter', { email: data.email });
    showNotification('Subscribed to newsletter. Thank you!', 'success');
    event.target.reset();
  } catch (err) {
    showNotification(String(err && err.message ? err.message : 'Subscription failed.'), 'error');
  }
}

function validateForm(data) {
  const errors = [];
  if (!data.name || data.name.trim().length < 2) errors.push('Name is required and must be at least 2 characters long.');
  if (!data.email || !isValidEmail(data.email)) errors.push('Please enter a valid email address.');
  if (!data.phone || data.phone.trim().length < 7) errors.push('Please enter a valid phone number.');
  return errors;
}
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

// ---------- Search / Tooltips / Notifications ----------
function initializeSearch() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.addEventListener('input', handleSearch);
}
function handleSearch(e) {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.service-card').forEach(card => {
    const h = card.querySelector('h3');
    const p = card.querySelector('p');
    const t = (h ? h.textContent : '').toLowerCase();
    const d = (p ? p.textContent : '').toLowerCase();
    card.style.display = (t.includes(q) || d.includes(q)) ? 'block' : 'none';
  });
}

function initializeTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    el.addEventListener('mouseenter', showTooltip);
    el.addEventListener('mouseleave', hideTooltip);
  });
}
function showTooltip(e) {
  const tt = document.createElement('div');
  tt.className = 'tooltip';
  tt.textContent = e.target.getAttribute('data-tooltip');
  document.body.appendChild(tt);
  const r = e.target.getBoundingClientRect();
  tt.style.left = r.left + (r.width/2) - (tt.offsetWidth/2) + 'px';
  tt.style.top = r.top - tt.offsetHeight - 5 + 'px';
}
function hideTooltip() { const t = document.querySelector('.tooltip'); if (t) t.remove(); }

function showNotification(message, type = 'info') {
  const n = document.createElement('div');
  n.className = `notification notification-${type}`;
  n.innerHTML = `<div class="notification-content"><span class="notification-message">${message}</span><button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button></div>`;
  document.body.appendChild(n);
  setTimeout(() => { if (n.parentElement) n.remove(); }, 5000);
}

// ---------- Modals ----------
function openModal(type, data) {
  document.querySelectorAll('.modal').forEach(m => m.remove());
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'dynamicModal';
  let content = '';

  if (type === 'eventRegistration') {
    content = `
      <div class="modal-content event-modal">
        <span class="close" onclick="closeModal()">&times;</span>
        <h2>Register for ${data.title}</h2>
        <p><strong>Date:</strong> ${data.date} &nbsp; <strong>Time:</strong> ${data.time}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <form id="eventRegistrationForm" class="registration-form">
          <div class="form-group"><label>Name *</label><input name="name" required></div>
          <div class="form-group"><label>Email *</label><input type="email" name="email" required></div>
          <div class="form-group"><label>Phone *</label><input type="tel" name="phone" required></div>
          <div class="modal-actions"><button type="submit" class="btn btn-primary">Confirm Registration</button><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button></div>
        </form>
      </div>`;
  } else if (type === 'courseDetails') {
    content = `
      <div class="modal-content course-modal">
        <span class="close" onclick="closeModal()">&times;</span>
        <h2>${data.title}</h2>
        <div class="course-modal-info">
          <p><strong>Duration:</strong> ${data.duration}</p>
          <p><strong>Level:</strong> ${data.level}</p>
          <p><strong>Price:</strong> ${data.price}</p>
        </div>
        <div class="course-description"><p>${data.description || ''}</p></div>
        <div class="course-curriculum"><ul>${(data.curriculum || []).map(i => `<li>${i}</li>`).join('')}</ul></div>
        <div class="course-requirements"><p>${data.requirements || ''}</p></div>
        <div class="modal-actions"><button class="btn btn-primary" onclick="enrollCourse('${data.title.toLowerCase().replace(/\s+/g,'-')}')">Enroll Now</button><button class="btn btn-secondary" onclick="closeModal()">Close</button></div>
      </div>`;
  }

  modal.innerHTML = content;
  document.body.appendChild(modal);
  modal.style.display = 'flex';
  const eventForm = document.getElementById('eventRegistrationForm');
  if (eventForm) eventForm.addEventListener('submit', (e) => submitEventRegistration(e, data));
}
function closeModal(modalId) {
  if (modalId) { const m = document.getElementById(modalId); if (m) m.remove(); return; }
  document.querySelectorAll('.modal').forEach(m => m.remove());
}

// ---------- Courses ----------
function initializeCourseFilter() {
  const filterButtons = document.querySelectorAll('.courses-filter .filter-btn');
  const courseCards = document.querySelectorAll('.course-card');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const f = button.getAttribute('data-filter');
      courseCards.forEach(card => { const pass = (f === 'all' || card.classList.contains(f) || card.dataset.level === f); card.style.display = pass ? 'block' : 'none'; });
    });
  });
}

function enrollCourse(courseId) {
  const registrationSection = document.getElementById('registration');
  const programSelect = document.getElementById('program');
  if (registrationSection && programSelect) {
    registrationSection.scrollIntoView({ behavior: 'smooth' });
    programSelect.value = courseId;
    showNotification('Please complete the registration form below to enroll.', 'info');
    // Seed progress for logged-in users
    try {
      const sess = portalSession();
      if (sess && sess.email) portalEnsureProgress(sess.email, courseId);
    } catch {}
  }
}
function viewCourseDetails(courseId) { const d = getCourseDetails(courseId); openModal('courseDetails', d); }
function getCourseDetails(courseId) {
  const courses = {
    'computer-classes': { title: 'Computer Classes', duration: '8 weeks', level: 'Beginner', price: 'KSh 15,000', description: 'Fundamentals of computers and Office Suite.', curriculum: ['Intro', 'Word', 'Excel'], requirements: 'None' },
    'web-development-classes': { title: 'Web Development Classes', duration: '12 weeks', level: 'Intermediate', price: 'KSh 25,000', description: 'Modern web dev with HTML, CSS, JS, React.', curriculum: ['HTML/CSS', 'JS', 'React'], requirements: 'Basic computer skills' },
    'graphic-design-classes': { title: 'Graphic Design Classes', duration: '10 weeks', level: 'Intermediate', price: 'KSh 20,000', description: 'Visual design with Adobe tools.', curriculum: ['Principles', 'Photoshop', 'Illustrator'], requirements: 'Creative mindset' }
  };
  return courses[courseId] || { title: 'Course', duration: 'TBD', level: 'TBD', price: 'TBD', description: 'Details not available', curriculum: [], requirements: 'TBD' };
}

// Keep registration program details in sync with selected program
function updateProgramDetails() {
  const select = document.getElementById('program');
  const panel = document.getElementById('programDetails');
  if (!select || !panel) return;
  const courseId = select.value;
  if (!courseId) { panel.style.display = 'none'; panel.innerHTML = ''; return; }
  const d = getCourseDetails(courseId);
  panel.style.display = 'block';
  panel.innerHTML = `
    <div class="program-details-inner">
      <p><strong>Program:</strong> ${d.title}</p>
      <p><strong>Duration:</strong> ${d.duration}</p>
      <p><strong>Level:</strong> ${d.level}</p>
      <p><strong>Price:</strong> ${d.price}</p>
      ${d.description ? `<p>${d.description}</p>` : ''}
    </div>`;
}

// ---------- News ----------
function initializeNewsFilter() {
  const buttons = document.querySelectorAll('.news-filter .filter-btn');
  const items = document.querySelectorAll('.news-item');
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => x.classList.remove('active')); b.classList.add('active');
    const f = b.getAttribute('data-filter');
    items.forEach(i => { i.style.display = (f === 'all' || i.dataset.category === f) ? 'block' : 'none'; });
  }));
}
function openNewsModal(newsId) { showNotification('News details coming soon!', 'info'); }
function loadMoreNews() { showNotification('No more news articles available at the moment. Check back later!', 'info'); }

// ---------- Events ----------
function handleKeyboardNavigation(e) {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'F12' || e.code === 'F12') { e.preventDefault(); toggleAdminAccess(); }
}
function submitEventRegistration(e, data) { e.preventDefault(); showNotification(`Successfully registered for ${data.title}!`, 'success'); closeModal(); }
function registerEvent(eventId) {
  const events = {
    'web-dev-workshop': { title:'Web Development Workshop', date:'Mar 15, 2024', time:'9:00-17:00', location:'Elgon Tech Hub', duration:'8 hours' },
    'tech-hackathon': { title:'Tech Innovation Hackathon', date:'Mar 22, 2024', time:'08:00-18:00', location:'Elgon Tech Hub', duration:'10 hours' },
    'career-meetup': { title:'Tech Career Development Meetup', date:'Mar 29, 2024', time:'18:00-20:00', location:'Elgon Tech Hub', duration:'2 hours' }
  };
  const data = events[eventId] || { title:'Event Registration', date:'TBD', time:'TBD', location:'Elgon Tech Hub', duration:'2 hours' };
  openModal('eventRegistration', data);
}
function viewEventDetails(eventId) {
  const map = {
    'web-dev-workshop': { title:'Web Development Workshop', date:'Mar 15, 2024', time:'9:00-17:00', location:'Elgon Tech Hub', duration:'8 hours', description:'Hands-on modern web dev.' },
    'tech-hackathon': { title:'Tech Innovation Hackathon', date:'Mar 22, 2024', time:'08:00-18:00', location:'Elgon Tech Hub', duration:'10 hours', description:'Build innovative solutions.' },
    'career-meetup': { title:'Tech Career Development Meetup', date:'Mar 29, 2024', time:'18:00-20:00', location:'Elgon Tech Hub', duration:'2 hours', description:'Career insights and networking.' }
  };
  const d = map[eventId] || { title:'Event', date:'TBD', time:'TBD', location:'Elgon Tech Hub', duration:'2 hours', description:'Details coming soon.' };
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `<div class="modal-content"><span class="close" onclick="closeModal()">&times;</span><h2>${d.title}</h2><p><strong>Date:</strong> ${d.date} &nbsp; <strong>Time:</strong> ${d.time}</p><p><strong>Location:</strong> ${d.location}</p><p>${d.description}</p><div class="modal-actions"><button class="btn btn-primary" onclick="registerEvent('${eventId}')">Register Now</button><button class="btn btn-secondary" onclick="closeModal()">Close</button></div></div>`;
  document.body.appendChild(modal);
  modal.style.display = 'flex';
}

// ---------- Gallery ----------
function openGalleryModal(id) { showNotification('Gallery modal coming soon!', 'info'); }

// ---------- Jobs ----------
function applyJob(jobId) { showNotification('Application submitted! We will contact you soon.', 'success'); }
function viewJobDetails(jobId) { showNotification('Job details coming soon!', 'info'); }

function requestMentorship(id) { showNotification('Mentorship request sent!', 'success'); }
const WHATSAPP_GROUPS = {
  'web-dev': 'https://chat.whatsapp.com/Fl8XAw5H2HJ2cIruzlF8w7',
  'graphic-design': 'https://chat.whatsapp.com/REPLACE_GRAPHIC_DESIGN_INVITE',
  'mobile-dev': 'https://chat.whatsapp.com/REPLACE_MOBILE_DEV_INVITE',
  'career': 'https://chat.whatsapp.com/REPLACE_CAREER_INVITE',
  'general': 'https://chat.whatsapp.com/REPLACE_GENERAL_INVITE',
  'projects': 'https://chat.whatsapp.com/REPLACE_PROJECTS_INVITE'
};
function openExternalUrl(url) {
  try {
    const w = window.open(url, '_blank', 'noopener');
    if (!w || w.closed || typeof w.closed === 'undefined') {
      window.location.href = url;
    }
  } catch {
    window.location.href = url;
  }
}
function joinForum(id) {
  const key = (id || '').toLowerCase();
  const url = WHATSAPP_GROUPS[key];
  if (url && url.startsWith('https://chat.whatsapp.com/')) {
    try { window.location.assign(url); } catch { window.location.href = url; }
  } else {
    showNotification('WhatsApp group link not configured yet. Please set the invite URL.', 'info');
  }
}
function openForumLogin() { showNotification('Forum login coming soon!', 'info'); }
function viewRecentPosts() { showNotification('Recent posts feature coming soon!', 'info'); }

// ---------- Payments / Misc ----------
function initiateMpesaPayment() { showNotification('M-Pesa integration coming soon!', 'info'); }
function initiatePayPalPayment() { showNotification('PayPal integration coming soon!', 'info'); }
function showBankDetails() { showNotification('Bank details modal coming soon!', 'info'); }
function viewPortfolioItem(id) { showNotification('Portfolio modal coming soon!', 'info'); }
function openDonationModal() { showNotification('Donation modal coming soon!', 'info'); }
function openTermsModal() { showNotification('Terms modal coming soon!', 'info'); }
function openPrivacyModal() { showNotification('Privacy modal coming soon!', 'info'); }
// openAIChart removed

// ---------- User Portal (client-only) ----------
const PORTAL_STORAGE = { users: 'portalUsers', session: 'portalSession' };
function portalRead(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } }
function portalWrite(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }
function portalUsers() { return portalRead(PORTAL_STORAGE.users, []); }
function portalSaveUsers(users) { portalWrite(PORTAL_STORAGE.users, users); }
function portalSession() { return portalRead(PORTAL_STORAGE.session, null); }
function portalSetSession(s) { portalWrite(PORTAL_STORAGE.session, s); }
function portalHash(s) { try { return btoa(unescape(encodeURIComponent(s))); } catch { return s; } }

// Payment confirmation removed: EmailJS configuration and handlers removed.

function generateToken() {
  const rand = Math.random().toString(36).slice(2);
  const time = Date.now().toString(36);
  return `${rand}.${time}`;
}

function getBaseUrl() { return window.location.origin + window.location.pathname; }

// ---------- Portal Progress (client-only) ----------
// Course IDs available on the site; used to build learning dashboard
const COURSE_IDS = ['computer-classes','web-development-classes','graphic-design-classes'];

function portalFindUser(email) {
  const users = portalUsers();
  const idx = users.findIndex(u => (u.email || '').toLowerCase() === (email || '').toLowerCase());
  return { users, idx, user: idx >= 0 ? users[idx] : null };
}

function portalSaveUserRecord(users, idx, user) {
  if (idx < 0) return false;
  users[idx] = user;
  portalSaveUsers(users);
  return true;
}

function portalEnsureProgress(email, courseId) {
  const found = portalFindUser(email);
  if (found.idx < 0 || !found.user) return false;
  const user = found.user;
  if (!user.progress) user.progress = { courses: {} };
  if (!user.progress.courses) user.progress.courses = {};
  if (!user.progress.courses[courseId]) {
    user.progress.courses[courseId] = {
      completedLessons: [],
      startedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      completed: false
    };
  }
  return portalSaveUserRecord(found.users, found.idx, user);
}

function getCourseCurriculum(courseId) {
  const details = getCourseDetails(courseId);
  return Array.isArray(details.curriculum) ? details.curriculum : [];
}

function getCourseTitle(courseId) {
  const details = getCourseDetails(courseId);
  return details.title || 'Course';
}

function portalComputePercent(progressEntry, totalLessons) {
  if (!progressEntry || !totalLessons) return 0;
  const done = Array.isArray(progressEntry.completedLessons) ? progressEntry.completedLessons.length : 0;
  return Math.max(0, Math.min(100, Math.round((done / totalLessons) * 100)));
}

function portalToggleLesson(courseId, lessonIndex) {
  const sess = portalSession();
  if (!sess) { showNotification('Please login to track progress.', 'info'); return; }
  const found = portalFindUser(sess.email);
  if (found.idx < 0 || !found.user) return;
  const user = found.user;
  portalEnsureProgress(sess.email, courseId);
  const curriculum = getCourseCurriculum(courseId);
  const total = curriculum.length;
  const entry = user.progress.courses[courseId];
  if (!Array.isArray(entry.completedLessons)) entry.completedLessons = [];
  const i = entry.completedLessons.indexOf(lessonIndex);
  if (i >= 0) {
    entry.completedLessons.splice(i, 1);
  } else {
    entry.completedLessons.push(lessonIndex);
    entry.completedLessons.sort((a,b) => a-b);
  }
  entry.lastUpdated = new Date().toISOString();
  entry.completed = (total > 0 && entry.completedLessons.length >= total);
  portalSaveUserRecord(found.users, found.idx, user);
  const modal = document.getElementById('userPortalModal');
  if (modal) renderUserPortal(modal);
}

function portalStartCourse(courseId) {
  const sess = portalSession();
  if (!sess) { showNotification('Please login to start a course.', 'info'); return; }
  const ok = portalEnsureProgress(sess.email, courseId);
  if (ok) {
    showNotification(`${getCourseTitle(courseId)} added to your learning.`, 'success');
    const modal = document.getElementById('userPortalModal');
    if (modal) renderUserPortal(modal);
  }
}

function renderLearningSection(email) {
  const found = portalFindUser(email);
  const user = found.user;
  const enrolled = (user && user.progress && user.progress.courses) ? Object.keys(user.progress.courses) : [];
  const available = COURSE_IDS.filter(id => !enrolled.includes(id));

  const enrolledHtml = enrolled.map(courseId => {
    const title = getCourseTitle(courseId);
    const curriculum = getCourseCurriculum(courseId);
    const entry = user.progress.courses[courseId];
    const pct = portalComputePercent(entry, curriculum.length);
    const lessons = curriculum.map((name, idx) => {
      const checked = entry.completedLessons && entry.completedLessons.includes(idx) ? 'checked' : '';
      return `<li><label><input type="checkbox" ${checked} onclick="portalToggleLesson('${courseId}', ${idx})"> ${name}</label></li>`;
    }).join('');
    return `
      <div class="learning-course">
        <div class="learning-course-header">
          <h4>${title}</h4>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${pct}%</span>
        </div>
        <ul class="learning-lessons">${lessons}</ul>
      </div>`;
  }).join('');

  const availableHtml = available.map(courseId => {
    const title = getCourseTitle(courseId);
    return `<div class="learning-course-card"><span>${title}</span><button class="btn btn-primary" onclick="portalStartCourse('${courseId}')">Start</button></div>`;
  }).join('');

  return `
    <div class="portal-learning">
      <h3>My Learning</h3>
      <div class="learning-enrolled">
        ${enrolled.length ? enrolledHtml : '<p>No courses started yet. Start a course below.</p>'}
      </div>
      <div class="learning-available">
        <h4>Available Courses</h4>
        ${availableHtml || '<p>All available courses are already started.</p>'}
      </div>
    </div>`;
}

// sendPaymentConfirmationEmail removed.

// handlePaymentConfirmationFromUrl removed.

function openUserPortal() {
  try { window.location.href = 'portal.html'; } catch { window.location.assign('portal.html'); }
}

function renderUserPortal(container) {
  const sess = portalSession();
  if (!sess) {
    container.innerHTML = `
      <div class="modal-content user-portal">
        <span class="close" onclick="closeModal('userPortalModal')">&times;</span>
        <h2>Login to Portal</h2>
        <div class="portal-auth">
          <div class="portal-tabs">
            <button class="tab-btn" data-tab="login" aria-selected="true">Login</button>
            <button class="tab-btn" data-tab="register">Register</button>
          </div>
          <div class="tab-panels">
            <form id="portalLoginForm" class="auth-form" data-panel="login">
              <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
              <div class="form-group"><label>Password</label><input type="password" name="password" required></div>
              <div class="modal-actions"><button type="submit" class="btn btn-primary">Login</button></div>
            </form>
            <form id="portalRegisterForm" class="auth-form hidden" data-panel="register">
              <div class="form-group"><label>Name</label><input name="name" required></div>
              <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
              <div class="form-group"><label>Password</label><input type="password" name="password" minlength="6" required></div>
              <div class="modal-actions"><button type="submit" class="btn btn-primary">Create Account</button></div>
            </form>
          </div>
        </div>
      </div>`;
    const tbs = container.querySelectorAll('.tab-btn');
    tbs.forEach(b => b.addEventListener('click', () => portalSwitchTab(container, b.getAttribute('data-tab'))));
    const lf = container.querySelector('#portalLoginForm');
    const rf = container.querySelector('#portalRegisterForm');
    // No settings tab.
    if (lf) lf.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(lf));
      const ok = portalDoLogin(d.email, d.password);
      if (!ok.ok) return showNotification(ok.msg, 'error');
      showNotification('Welcome back!', 'success');
      renderUserPortal(container);
    });
    if (rf) rf.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(rf));
      if (!d.name || !d.email || !d.password) return showNotification('All fields are required.', 'error');
      const ok = portalDoRegister(d.name, d.email, d.password);
      if (!ok.ok) return showNotification(ok.msg, 'error');
      showNotification('Account created. You are now logged in.', 'success');
      renderUserPortal(container);
    });
    return;
  }

  container.innerHTML = `
    <div class="modal-content user-portal">
      <span class="close" onclick="closeModal('userPortalModal')">&times;</span>
      <div class="portal-header">
        <h2>Hello, ${sess.name || 'User'}</h2>
        <div class="portal-actions"><button class="btn" id="portalLogoutBtn">Logout</button></div>
      </div>
      <div class="portal-body">
        <p>You are logged in as <strong>${sess.email}</strong>.</p>
        
        ${renderLearningSection(sess.email)}
        <div class="portal-settings">
          <h3>Settings</h3>
          <p>No payment setup required.</p>
        </div>
      </div>
    </div>`;
  const lb = container.querySelector('#portalLogoutBtn');
  if (lb) lb.addEventListener('click', () => { portalSetSession(null); showNotification('Logged out.', 'info'); renderUserPortal(container); });
  // No payment settings or resend actions.
}

// ---------- Dedicated Portal Page Rendering ----------
const VIDEO_LIBRARY = {
  'computer-classes': [
    'https://www.youtube.com/embed/2eebptXfEvw',
    'https://www.youtube.com/embed/Dv7gLPB9O6Y',
    'https://www.youtube.com/embed/UB1O30fR-EE'
  ],
  'web-development-classes': [
    'https://www.youtube.com/embed/pQN-pnXPaVg',
    'https://www.youtube.com/embed/hdI2bqOjy3c',
    'https://www.youtube.com/embed/w7ejDZ8SWv8'
  ],
  'graphic-design-classes': [
    'https://www.youtube.com/embed/8ZK-Sgq3J6s',
    'https://www.youtube.com/embed/1wfeqDyMUx4',
    'https://www.youtube.com/embed/IvAj64QJxEo'
  ]
};

function getCourseVideos(courseId) {
  const vids = VIDEO_LIBRARY[courseId] || [];
  const curriculum = getCourseCurriculum(courseId);
  // Ensure a URL per lesson (fallback to first if fewer)
  if (vids.length < curriculum.length && vids.length > 0) {
    const out = [];
    for (let i = 0; i < curriculum.length; i++) out.push(vids[i % vids.length]);
    return out;
  }
  return vids.slice(0, curriculum.length);
}

function renderPortalApp() {
  const sess = portalSession();
  const welcome = document.getElementById('portalWelcome');
  const player = document.getElementById('portalPlayer');
  const progress = document.getElementById('portalProgress');
  if (!sess) {
    portalRenderAuth(welcome || document.body);
    if (player) player.innerHTML = '';
    if (progress) progress.innerHTML = '';
    const lb = document.getElementById('portalLogoutBtn');
    if (lb) lb.addEventListener('click', () => { portalSetSession(null); showNotification('Logged out.', 'info'); renderPortalApp(); });
    return;
  }

  if (welcome) {
    const s = portalSettingsRead();
    welcome.innerHTML = `
      <div>
        <h2>Welcome, ${sess.name || 'Learner'}</h2>
        <p>Select a course and a lesson to start learning. Use the button to mark lessons as completed and track your progress.</p>
        <div class="portal-settings-bar" style="margin-top:12px; display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
          <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
            <input type="checkbox" id="settingAutoAdvance" ${s.autoAdvance ? 'checked' : ''}> Auto-advance to next lesson
          </label>
          <label style="display:flex; align-items:center; gap:6px; cursor:pointer;">
            <input type="checkbox" id="settingConfirmComplete" ${s.confirmOnAutoComplete ? 'checked' : ''}> Confirm before auto-complete
          </label>
        </div>
      </div>`;
    const autoAdv = document.getElementById('settingAutoAdvance');
    const confirmChk = document.getElementById('settingConfirmComplete');
    if (autoAdv) autoAdv.addEventListener('change', () => { const st = portalSettingsRead(); st.autoAdvance = !!autoAdv.checked; portalSettingsWrite(st); });
    if (confirmChk) confirmChk.addEventListener('change', () => { const st = portalSettingsRead(); st.confirmOnAutoComplete = !!confirmChk.checked; portalSettingsWrite(st); });
  }

  const courseId = (COURSE_IDS[0]);
  if (player) portalRenderCoursePlayer(player, courseId, 0);
  if (progress) progress.innerHTML = renderLearningSection(sess.email);

  const lb = document.getElementById('portalLogoutBtn');
  if (lb) lb.addEventListener('click', () => { portalSetSession(null); showNotification('Logged out.', 'info'); try { window.location.href = 'index.html'; } catch { window.location.assign('index.html'); } });
}

function portalRenderAuth(container) {
  const shell = document.createElement('div');
  shell.innerHTML = `
    <div class="portal-auth" style="max-width:720px; margin: 16px auto;">
      <h2>Login to Portal</h2>
      <div class="portal-tabs" style="display:flex; gap:8px; margin:8px 0;">
        <button class="tab-btn" data-tab="login" aria-selected="true">Login</button>
        <button class="tab-btn" data-tab="register">Register</button>
      </div>
      <div class="tab-panels">
        <form id="portalLoginFormPage" class="auth-form" data-panel="login" style="display:block;">
          <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
          <div class="form-group"><label>Password</label><input type="password" name="password" required></div>
          <div class="modal-actions"><button type="submit" class="btn btn-primary">Login</button></div>
        </form>
        <form id="portalRegisterFormPage" class="auth-form" data-panel="register" style="display:none;">
          <div class="form-group"><label>Name</label><input name="name" required></div>
          <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
          <div class="form-group"><label>Password</label><input type="password" name="password" minlength="6" required></div>
          <div class="modal-actions"><button type="submit" class="btn btn-primary">Create Account</button></div>
        </form>
      </div>
    </div>`;
  container.innerHTML = '';
  container.appendChild(shell);
  const tbs = shell.querySelectorAll('.tab-btn');
  tbs.forEach(b => b.addEventListener('click', () => {
    tbs.forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
    const tab = b.getAttribute('data-tab');
    shell.querySelectorAll('.auth-form').forEach(p => p.style.display = (p.getAttribute('data-panel') === tab ? 'block' : 'none'));
  }));
  const lf = shell.querySelector('#portalLoginFormPage');
  const rf = shell.querySelector('#portalRegisterFormPage');
  if (lf) lf.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(lf));
    const ok = portalDoLogin(d.email, d.password);
    if (!ok.ok) return showNotification(ok.msg, 'error');
    showNotification('Welcome back!', 'success');
    renderPortalApp();
  });
  if (rf) rf.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(rf));
    if (!d.name || !d.email || !d.password) return showNotification('All fields are required.', 'error');
    const ok = portalDoRegister(d.name, d.email, d.password);
    if (!ok.ok) return showNotification(ok.msg, 'error');
    showNotification('Account created. You are now logged in.', 'success');
    renderPortalApp();
  });
}

function portalRenderCoursePlayer(container, courseId, lessonIndex) {
  const details = getCourseDetails(courseId);
  const curriculum = getCourseCurriculum(courseId);
  if (!curriculum.length) { container.innerHTML = '<p>No lessons available yet.</p>'; return; }
  const videos = getCourseVideos(courseId);
  const url = videos[lessonIndex] || videos[0] || '';
  const lessonsHtml = curriculum.map((name, idx) => {
    const cls = idx === lessonIndex ? 'lesson-chip active' : 'lesson-chip';
    return `<button class="${cls}" data-lesson="${idx}">${name}</button>`;
  }).join('');

  container.innerHTML = `
    <div class="portal-course-select">
      <label for="portalCourseSelect"><strong>Course:</strong></label>
      <select id="portalCourseSelect">
        ${COURSE_IDS.map(id => `<option value="${id}" ${id===courseId?'selected':''}>${getCourseTitle(id)}</option>`).join('')}
      </select>
    </div>
    <div class="lesson-list" id="portalLessonList">${lessonsHtml}</div>
    <div class="player">
      <div id="yt-player" class="video-frame"></div>
      <div class="player-actions">
        <button class="btn btn-primary" id="markCompletedBtn">Mark lesson as completed</button>
        <button class="btn" id="nextLessonBtn">Next lesson</button>
      </div>
    </div>`;

  const courseSelect = container.querySelector('#portalCourseSelect');
  if (courseSelect) courseSelect.addEventListener('change', (e) => {
    portalRenderCoursePlayer(container, e.target.value, 0);
  });
  const list = container.querySelector('#portalLessonList');
  if (list) list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lesson]');
    if (!btn) return;
    const idx = parseInt(btn.getAttribute('data-lesson'), 10) || 0;
    portalRenderCoursePlayer(container, courseId, idx);
  });
  const markBtn = container.querySelector('#markCompletedBtn');
  if (markBtn) markBtn.addEventListener('click', () => {
    portalToggleLesson(courseId, lessonIndex);
    const prog = document.getElementById('portalProgress');
    if (prog) {
      const sess = portalSession();
      if (sess) prog.innerHTML = renderLearningSection(sess.email);
    }
  });
  const nextBtn = container.querySelector('#nextLessonBtn');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    const next = Math.min(lessonIndex + 1, Math.max(0, curriculum.length - 1));
    if (next !== lessonIndex) portalRenderCoursePlayer(container, courseId, next);
  });

  // Initialize YouTube player with API and end-event tracking
  portalInitYouTubePlayer(url, courseId, lessonIndex, container);
}

// ---------- YouTube IFrame API integration ----------
let __ytReady = false;
let __ytQueue = [];
let __ytPlayer = null;
let __ytCtx = { courseId: null, lessonIndex: 0 };

function onYouTubeIframeAPIReady() { // global callback
  __ytReady = true;
  __ytQueue.forEach(fn => { try { fn(); } catch {} });
  __ytQueue = [];
}
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

function ytExtractId(url) {
  if (!url) return '';
  // supports /embed/VIDEOID and watch?v=VIDEOID
  const m1 = url.match(/\/embed\/([a-zA-Z0-9_-]{6,})/);
  if (m1) return m1[1];
  const m2 = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (m2) return m2[1];
  return '';
}

function portalInitYouTubePlayer(url, courseId, lessonIndex, container) {
  __ytCtx = { courseId, lessonIndex };
  const init = () => {
    try { if (__ytPlayer && __ytPlayer.destroy) __ytPlayer.destroy(); } catch {}
    const videoId = ytExtractId(url);
    __ytPlayer = new YT.Player('yt-player', {
      width: '100%',
      videoId,
      playerVars: { rel: 0, modestbranding: 1, origin: window.location.origin },
      events: {
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED) {
            const st = portalSettingsRead();
            let proceed = true;
            if (st.confirmOnAutoComplete) {
              try { proceed = window.confirm('Mark this lesson as completed?'); } catch { proceed = true; }
            }
            if (proceed) {
              portalToggleLesson(__ytCtx.courseId, __ytCtx.lessonIndex);
              const prog = document.getElementById('portalProgress');
              if (prog) { const sess = portalSession(); if (sess) prog.innerHTML = renderLearningSection(sess.email); }
            }
            if (st.autoAdvance) {
              const curriculum = getCourseCurriculum(__ytCtx.courseId);
              const next = Math.min(__ytCtx.lessonIndex + 1, Math.max(0, curriculum.length - 1));
              if (next !== __ytCtx.lessonIndex) portalRenderCoursePlayer(container, __ytCtx.courseId, next);
            }
          }
        }
      }
    });
  };
  if (window.YT && window.YT.Player && __ytReady) {
    init();
  } else {
    __ytQueue.push(init);
  }
}

// ---------- Portal Settings ----------
const PORTAL_SETTINGS_KEY = 'portalSettings';
function portalSettingsDefault() { return { autoAdvance: true, confirmOnAutoComplete: false }; }
function portalSettingsRead() {
  try {
    const raw = localStorage.getItem(PORTAL_SETTINGS_KEY);
    if (!raw) return portalSettingsDefault();
    const v = JSON.parse(raw);
    return {
      autoAdvance: !!v.autoAdvance,
      confirmOnAutoComplete: !!v.confirmOnAutoComplete
    };
  } catch { return portalSettingsDefault(); }
}
function portalSettingsWrite(settings) {
  try { localStorage.setItem(PORTAL_SETTINGS_KEY, JSON.stringify(settings)); } catch {}
}

function portalSwitchTab(container, tab) {
  container.querySelectorAll('.tab-btn').forEach(b => b.setAttribute('aria-selected', b.getAttribute('data-tab') === tab ? 'true' : 'false'));
  container.querySelectorAll('.auth-form').forEach(p => p.classList.toggle('hidden', p.getAttribute('data-panel') !== tab));
}

function portalDoRegister(name, email, password) {
  const list = portalUsers();
  const exists = list.some(u => (u.email || '').toLowerCase() === (email || '').toLowerCase());
  if (exists) return { ok: false, msg: 'Email already registered.' };
  list.push({ name: name || 'User', email, password: portalHash(password) });
  portalSaveUsers(list);
  portalSetSession({ email, name: name || 'User' });
  return { ok: true };
}

function portalDoLogin(email, password) {
  const list = portalUsers();
  const hash = portalHash(password);
  const u = list.find(x => (x.email || '').toLowerCase() === (email || '').toLowerCase() && x.password === hash);
  if (!u) return { ok: false, msg: 'Invalid email or password.' };
  portalSetSession({ email: u.email, name: u.name || 'User' });
  return { ok: true };
}

// renderPaymentStatus removed.
// ---------- Admin (stubs so UI does not error) ----------
function toggleAdminAccess() { const a = document.getElementById('adminAccess'); if (a) a.style.display = (a.style.display === 'none' || !a.style.display) ? 'block' : 'none'; }
function openNewsAdmin() { const p = document.getElementById('newsAdminPanel'); if (p) p.style.display = 'flex'; }
function closeNewsAdmin() { const p = document.getElementById('newsAdminPanel'); if (p) p.style.display = 'none'; }
function showAddNewsForm() { const f = document.getElementById('newsForm'); if (f) f.style.display = 'block'; }
function cancelNewsForm() { const f = document.getElementById('newsForm'); if (f) f.style.display = 'none'; }
function refreshNewsList() { const c = document.getElementById('newsListContainer'); if (c) c.innerHTML = '<p>News management ready.</p>'; }

function openCourseAdmin() { const p = document.getElementById('courseAdminPanel'); if (p) p.style.display = 'flex'; refreshCourseList(); }
function closeCourseAdmin() { const p = document.getElementById('courseAdminPanel'); if (p) p.style.display = 'none'; cancelCourseForm(); }
function showAddCourseForm() { const f = document.getElementById('courseForm'); if (f) f.style.display = 'block'; }
function cancelCourseForm() { const f = document.getElementById('courseForm'); if (f) f.style.display = 'none'; }
function refreshCourseList() { const c = document.getElementById('courseListContainer'); if (c) c.innerHTML = '<p>Course management ready.</p>'; }

function openJobAdmin() { const p = document.getElementById('jobAdminPanel'); if (p) p.style.display = 'flex'; refreshJobList(); }
function closeJobAdmin() { const p = document.getElementById('jobAdminPanel'); if (p) p.style.display = 'none'; cancelJobForm(); }
function showAddJobForm() { const f = document.getElementById('jobForm'); if (f) f.style.display = 'block'; }
function cancelJobForm() { const f = document.getElementById('jobForm'); if (f) f.style.display = 'none'; }
function refreshJobList() { const c = document.getElementById('jobListContainer'); if (c) c.innerHTML = '<p>Job management ready.</p>'; }

function initializeNewsManagement() { /* placeholder to avoid errors; can be extended */ }
function setupCourseForm() { const f=document.getElementById('courseArticleForm'); if(f) f.addEventListener('submit', (e)=>{e.preventDefault(); showNotification('Course saved!', 'success');}); }
function setupJobForm() { const f=document.getElementById('jobArticleForm'); if(f) f.addEventListener('submit', (e)=>{e.preventDefault(); showNotification('Job saved!', 'success');}); }

// Hook news form to backend
(function setupNewsForm(){
  const f = document.getElementById('newsArticleForm');
  if (!f) return;
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    try {
      await postJson('/api/news', {
        title: data.title || data.newsTitle || '',
        summary: data.summary || data.newsSummary || '',
        url: data.url || data.newsUrl || '',
        content: data.content || data.newsContent || ''
      });
      showNotification('News saved and notifications sent (if configured).', 'success');
      f.reset();
    } catch (err) {
      showNotification(String(err && err.message ? err.message : 'Failed to save news.'), 'error');
    }
  });
})();


