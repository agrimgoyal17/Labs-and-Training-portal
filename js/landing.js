// ===========================
// Landing Page JS – NLTSDP
// ===========================
let currentRole = 'student';

// ---- Particles ----
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 12}s;animation-delay:${Math.random() * 10}s;width:${2 + Math.random() * 3}px;height:${2 + Math.random() * 3}px;opacity:${0.2 + Math.random() * 0.5};`;
    container.appendChild(p);
  }
}

// ---- Navbar scroll ----
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- Animate counters ----
function animateNumbers() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (p < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString() + (target >= 100 ? '+' : '');
    }
    requestAnimationFrame(update);
  });
}

// ---- Intersection Observer ----
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('visible'));
}, { threshold: 0.1 });

// ---- Modals ----
function showLoginModal() { document.getElementById('loginModal').classList.add('active'); document.body.style.overflow = 'hidden'; }
function showRegisterModal() { document.getElementById('registerModal').classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeModal(id) { document.getElementById(id).classList.remove('active'); document.body.style.overflow = ''; }
function switchModal(from, to) { closeModal(from); setTimeout(() => { document.getElementById(to).classList.add('active'); document.body.style.overflow = 'hidden'; }, 150); }

document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', e => { if (e.target === el) closeModal(el.id); });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.active').forEach(m => closeModal(m.id));
});

// ---- Role Selector ----
function selectRole(btn, roleGroup) {
  btn.closest('.role-selector').querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentRole = btn.dataset.role;
}

// ---- Password visibility ----
function togglePassword(id) {
  const inp = document.getElementById(id);
  if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
}

// ============================================
// USER SESSION MANAGEMENT
// ============================================
function getNameFromEmail(emailOrId) {
  if (!emailOrId) return 'User';
  const str = emailOrId.trim();
  if (str.includes('/')) {
    const parts = str.split('/').filter(Boolean);
    return 'Student ' + (parts[parts.length - 1] || '');
  }
  if (str.includes('@')) {
    const local = str.split('@')[0];
    return local.replace(/[._\-]+/g, ' ').replace(/\d+$/, '').trim()
      .split(' ').map(w => w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : '')
      .filter(w => w.length > 0).join(' ') || local;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getInitials(name) {
  const parts = (name || 'U').trim().split(' ').filter(Boolean);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : (name || 'U').slice(0, 2).toUpperCase();
}

const ROLE_DEFAULTS = {
  student: { designation: 'B.Tech Student', institute: '', branch: '', semester: 1 },
  faculty: { designation: 'Faculty Member', institute: '', branch: 'CSE', semester: null },
  admin: { designation: 'Institute Admin', institute: '', branch: null, semester: null },
  ministry: { designation: 'Ministry Official', institute: 'Ministry of Education, GoI', branch: null, semester: null }
};

const DASHBOARDS = {
  student: 'dashboards/student.html',
  faculty: 'dashboards/faculty.html',
  admin: 'dashboards/admin.html',
  ministry: 'dashboards/ministry.html'
};

/** Save fresh user session to localStorage */
function createSession(data) {
  const session = {
    // Identity
    name: data.name || getNameFromEmail(data.email),
    email: data.email || '',
    phone: data.phone || '',
    avatar: getInitials(data.name || getNameFromEmail(data.email)),
    role: data.role || 'student',
    // Academic
    branch: data.branch || (ROLE_DEFAULTS[data.role] || {}).branch || '',
    semester: data.semester || (ROLE_DEFAULTS[data.role] || {}).semester || 1,
    institute: data.institute || '',
    designation: data.designation || (ROLE_DEFAULTS[data.role] || {}).designation || 'User',
    // Password (hashed-ish – just stored for demo; real apps use backend)
    passwordHint: data.password || '',
    // Stats — NEW USER = ALL ZEROS
    stats: {
      labsCompleted: 0,
      labsPending: 0,
      overallScore: 0,
      certificates: 0,
      dayStreak: 0,
      batchRank: '-',
      labHours: 0,
    },
    // Progress data
    completedLabs: [],   // array of { labId, mode, score, date }
    notebooks: [],
    // Meta
    isNewUser: true,
    joinDate: new Date().toISOString(),
    loginTime: new Date().toISOString(),
    theme: localStorage.getItem('nltsdp_theme') || 'dark',
  };
  localStorage.setItem('nltsdp_user', JSON.stringify(session));
  return session;
}

// ---- Demo Login ----
const DEMO_SESSIONS = {
  student: {
    name: 'Demo Student', email: 'demo.student@nltsdp.edu.in',
    phone: '9876543210', role: 'student',
    branch: 'CSE', semester: 5, institute: 'IIT Bombay (Demo)',
    designation: 'B.Tech Student (CSE)',
    isNewUser: false,
    stats: { labsCompleted: 14, labsPending: 4, overallScore: 87.4, certificates: 8, dayStreak: 12, batchRank: '#3', labHours: 284 },
    completedLabs: ['cse-y1-1', 'cse-y1-2', 'cse-y1-3', 'cse-y2-1', 'cse-y2-2', 'cse-y2-3', 'cse-y3-1', 'cse-y3-2'],
  },
  faculty: {
    name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@iitb.ac.in',
    phone: '9988776655', role: 'faculty',
    branch: 'CSE', semester: null, institute: 'IIT Bombay',
    designation: 'Associate Professor – CSE',
    isNewUser: false, stats: {}, completedLabs: [],
  },
  admin: {
    name: 'Prof. Meena Patel', email: 'admin@iitb.ac.in',
    phone: '9966554433', role: 'admin',
    branch: null, semester: null, institute: 'IIT Bombay',
    designation: 'Institute Admin',
    isNewUser: false, stats: {}, completedLabs: [],
  },
  ministry: {
    name: 'Dr. Arun Verma', email: 'ministry@moe.gov.in',
    phone: '9900112233', role: 'ministry',
    branch: null, semester: null, institute: 'Ministry of Education, GoI',
    designation: 'Deputy Secretary – Tech. Education',
    isNewUser: false, stats: {}, completedLabs: [],
  }
};

function demoLogin(role) {
  const demo = DEMO_SESSIONS[role] || DEMO_SESSIONS.student;
  demo.avatar = getInitials(demo.name);
  demo.joinDate = demo.joinDate || new Date().toISOString();
  demo.loginTime = new Date().toISOString();
  demo.theme = localStorage.getItem('nltsdp_theme') || 'dark';
  localStorage.setItem('nltsdp_user', JSON.stringify(demo));
  window.location.href = DASHBOARDS[role] || DASHBOARDS.student;
}

// ---- Real Login ----
function handleLogin(e) {
  e.preventDefault();
  clearMsg('loginError');
  const emailVal = (document.getElementById('loginEmail')?.value || '').trim();
  const passVal = document.getElementById('loginPassword')?.value || '';
  if (!emailVal) { showMsg('loginError', 'Email or Enrollment number is required.'); return; }
  if (passVal.length < 4) { showMsg('loginError', 'Password must be at least 4 characters long.'); return; }

  // Check if user exists in localStorage (registered before)
  let session = null;
  try { session = JSON.parse(localStorage.getItem('nltsdp_user')); } catch (ex) { }
  if (session && session.email === emailVal) {
    // Returning user — keep their data, just update login time
    session.loginTime = new Date().toISOString();
    session.isNewUser = false;
    localStorage.setItem('nltsdp_user', JSON.stringify(session));
  } else {
    // New login — create fresh session with zeros
    session = createSession({ email: emailVal, password: passVal, role: currentRole });
  }

  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) { btn.innerHTML = '<span>Signing in...</span>'; btn.disabled = true; }
  setTimeout(() => { window.location.href = DASHBOARDS[currentRole] || DASHBOARDS.student; }, 900);
}

// ---- Register ----
function handleRegister(e) {
  e.preventDefault();
  clearMsg('regError');

  const name = document.getElementById('regName')?.value.trim() || '';
  const email = document.getElementById('regEmail')?.value.trim() || '';
  const phone = document.getElementById('regPhone')?.value.trim() || '';
  const institute = document.getElementById('regInstitute')?.value.trim() || '';
  const branch = document.getElementById('regBranch')?.value || '';
  const semester = parseInt(document.getElementById('regSemester')?.value) || 1;
  const password = document.getElementById('regPassword')?.value || '';
  const confirm = document.getElementById('regConfirm')?.value || '';

  if (!name) { showMsg('regError', 'Please enter your full name.'); return; }
  if (!email) { showMsg('regError', 'Email address is required.'); return; }
  if (!email.includes('@')) { showMsg('regError', 'Please enter a valid email format.'); return; }
  if (password.length < 6) { showMsg('regError', 'Password must be at least 6 characters long.'); return; }
  if (password !== confirm) { showMsg('regError', 'Passwords do not match.'); return; }

  // Create session with ZERO stats (new user)
  createSession({
    name, email, phone, institute, branch, semester,
    password,
    role: currentRole === 'admin' ? 'admin' : currentRole === 'faculty' ? 'faculty' : 'student',
    designation: branch ? `B.Tech Student (${branch})` : 'Student',
  });

  const btn = document.getElementById('regSubmitBtn');
  if (btn) { btn.innerHTML = '<span>Creating account...</span>'; btn.disabled = true; }

  setTimeout(() => {
    closeModal('registerModal');
    showLoginModal();
    // Pre-fill login modal
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) loginEmail.value = email;
    if (btn) {
      btn.innerHTML = '<span>Create Account</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      btn.disabled = false;
    }
    // Show success banner inside login modal
    showMsg('loginError', '✅ Account created! Please log in.', true);
  }, 1000);
}

function showMsg(id, msg, isSuccess = false) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    const form = document.querySelector(id === 'regError' ? '#registerForm' : '.login-form');
    if (form) form.prepend(el);
  }
  el.style.cssText = `background:rgba(${isSuccess ? '16,185,129' : '239,68,68'},0.1);border:1px solid rgba(${isSuccess ? '16,185,129' : '239,68,68'},0.35);color:${isSuccess ? '#10b981' : '#ef4444'};padding:10px 14px;border-radius:10px;font-size:13px;margin-bottom:10px;transition:0.3s;`;
  el.textContent = msg;
  if (!isSuccess) setTimeout(() => clearMsg(id), 4500);
}
function clearMsg(id) { const el = document.getElementById(id); if (el) el.remove(); }

function showBranchInfo() { showLoginModal(); }
function toggleMobileMenu() { showLoginModal(); }

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  animateNumbers();
  setTimeout(animateNumbers, 500);
  document.querySelectorAll('.feature-card, .branch-card, .about-card').forEach(el => observer.observe(el));
});
