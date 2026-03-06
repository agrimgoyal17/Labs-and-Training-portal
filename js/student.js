// ===================================================
// student.js – NLTSDP Student Dashboard
// Handles: session, theme, settings, real data, labs
// ===================================================

// ============== SESSION ==============
function getSession() {
  try {
    const raw = localStorage.getItem('nltsdp_user');
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  // Fresh guest session — all zeros
  return {
    name: 'Guest User', email: 'guest@nltsdp.edu.in', phone: '',
    avatar: 'GU', role: 'student', branch: 'CSE', year: 1, semester: 1,
    institute: 'My Institute', designation: 'B.Tech Student',
    isNewUser: true,
    stats: { labsCompleted: 0, labsPending: 0, overallScore: 0, certificates: 0, dayStreak: 0, batchRank: '-', labHours: 0 },
    completedLabs: [], notebooks: [], theme: 'dark', joinDate: new Date().toISOString()
  };
}

function saveSession(updates) {
  const s = getSession();
  const merged = Object.assign(s, updates);
  localStorage.setItem('nltsdp_user', JSON.stringify(merged));
  return merged;
}

const SESSION = getSession();

// ============== THEME SYSTEM ==============
function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme:dark)').matches;
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  } else {
    root.setAttribute('data-theme', theme);
  }
  localStorage.setItem('nltsdp_theme', theme);
  // Update theme cards UI
  document.querySelectorAll('.theme-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.theme === theme);
  });
  // Update select in header if any
  const themeSelect = document.getElementById('themeQuickSelect');
  if (themeSelect) themeSelect.value = theme;
}

// Apply saved theme immediately on load
(function () {
  const saved = localStorage.getItem('nltsdp_theme') || SESSION.theme || 'dark';
  applyTheme(saved);
})();

// ============== GREET ==============
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  if (h < 21) return 'Good Evening';
  return 'Good Night';
}

// ============== APPLY SESSION TO UI ==============
function applyUserSession() {
  const s = SESSION;
  const firstName = (s.name || 'User').split(' ')[0];

  // Greeting
  const greetEl = document.getElementById('dashGreeting');
  if (greetEl) greetEl.textContent = `${getGreeting()}, ${firstName}! 👋`;

  // Welcome subtitle with info
  const greetSub = document.getElementById('dashGreetSub');
  if (greetSub) {
    const branch = s.branch ? `${s.branch}` : '';
    const sem = s.semester ? `Semester ${s.semester}` : '';
    const inst = s.institute ? s.institute : '';
    greetSub.textContent = [branch, sem, inst].filter(Boolean).join(' · ') || 'Welcome to NLTSDP';
  }

  // Sidebar
  const sideAv = document.getElementById('sidebarAvatar');
  const sideName = document.getElementById('sidebarUserName');
  const sideRole = document.getElementById('sidebarUserRole');
  if (sideAv) sideAv.textContent = s.avatar || 'GU';
  if (sideName) sideName.textContent = s.name || 'User';
  if (sideRole) sideRole.textContent = [s.branch, s.semester ? `Sem ${s.semester}` : ''].filter(Boolean).join(' · ') || s.designation || 'Student';

  // Topbar avatar
  const topAv = document.getElementById('topbarAvatar');
  if (topAv) topAv.textContent = s.avatar || 'GU';

  // Stats widgets — use REAL data (0 for new users)
  const stats = s.stats || {};
  setEl('statLabsDone', (stats.labsCompleted !== undefined ? stats.labsCompleted : 0).toString());
  setEl('statPending', (stats.labsPending !== undefined ? stats.labsPending : 0).toString());
  setEl('statScore', stats.overallScore ? parseFloat(stats.overallScore).toFixed(1) : '0.0');
  setEl('statCerts', (stats.certificates !== undefined ? stats.certificates : 0).toString());
  setEl('statStreak', (stats.dayStreak !== undefined ? stats.dayStreak : 0).toString());
  setEl('statRank', stats.batchRank || '-');

  // Show new-user onboarding banner if isNewUser
  if (s.isNewUser) {
    const ow = document.getElementById('onboardBanner');
    if (ow) ow.style.display = 'block';
  }
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ============== SECTION NAVIGATION ==============
function showSection(id) {
  document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const sec = document.getElementById('section-' + id);
  if (sec) sec.classList.add('active');
  document.getElementById('pageTitle').textContent = id.charAt(0).toUpperCase() + id.slice(1);

  // Activate sidebar link
  document.querySelectorAll('.sidebar-link').forEach(l => {
    if (l.getAttribute('onclick') && l.getAttribute('onclick').includes(`'${id}'`)) l.classList.add('active');
  });

  // Lazy-init sections
  if (id === 'labs') renderLabs(currentYear, currentDiff);
  if (id === 'progress') renderProgress();
  if (id === 'resources') renderResources();
  if (id === 'calendar') renderCalendar();
  if (id === 'certificates') renderCertificates();
  if (id === 'forum') renderForum();
  if (id === 'notifications') renderNotifications();
  if (id === 'settings') initSettings();
}

function switchTab(btn, tabId) {
  btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ============== BIOCHEMISTRY ENROLLMENT NAV ==============
function navigateToEnrollment() {
  // Navigate to biochemistry enrollment page
  window.location.href = 'biochemistry-enrollment.html';
}

// ============== TOAST ==============
function showToast(title, text, type = 'info') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<div class="toast-icon">${icons[type] || 'ℹ️'}</div><div class="toast-body"><div class="toast-title">${title}</div><div class="toast-text">${text}</div></div><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
  document.getElementById('toastContainer').appendChild(el);
  setTimeout(() => el.remove && el.remove(), 4000);
}

// ============== LAB COMPLETION (Certificate logic) ==============
function startLab(labId) {
  showToast('Lab Started 🚀', 'Lab is running! Complete it to earn a certificate.', 'info');
}

function completeLab(labId, mode, score) {
  const s = getSession();
  const already = (s.completedLabs || []).find(cl => cl.labId === labId && cl.mode === mode);
  if (already) { showToast('Already Done', 'This lab has already been completed!', 'warning'); return; }

  // Add to completed
  const entry = { labId, mode, score, date: new Date().toISOString().split('T')[0] };
  s.completedLabs = [...(s.completedLabs || []), entry];

  // Update stats
  s.stats = s.stats || {};
  s.stats.labsCompleted = (s.completedLabs || []).length;
  s.stats.overallScore = Math.round((s.completedLabs.reduce((a, c) => a + (c.score || 0), 0) / s.completedLabs.length) * 10) / 10;
  s.stats.labHours = (s.stats.labHours || 0) + 3;
  s.stats.dayStreak = (s.stats.dayStreak || 0) + 1;
  s.isNewUser = false;

  // Certificate issued?
  let certIssued = false;
  if (score >= 70) {
    s.stats.certificates = (s.stats.certificates || 0) + 1;
    certIssued = true;
  }

  saveSession(s);
  applyUserSession();

  if (certIssued) {
    showToast('🏆 Certificate Earned!', `Score ${score}/100 – Certificate is ready for download!`, 'success');
  } else {
    showToast('Lab Complete ✅', `Score: ${score}/100. You need 70+ marks to earn a certificate.`, score >= 50 ? 'info' : 'warning');
  }
  renderLabs(currentYear, currentDiff);
  renderCertificates();
}

// ============== RENDER RECENT ACTIVITY ==============
function renderRecentActivity() {
  const tbody = document.getElementById('recentActivityTable');
  if (!tbody) return;
  const completed = (SESSION.completedLabs || []);
  if (completed.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-dim);padding:24px;">No labs completed yet. Start your first lab! 🚀</td></tr>`;
    return;
  }
  tbody.innerHTML = completed.slice(-6).reverse().map((r, i) => `
    <tr>
      <td>${r.labId || 'Lab ' + (i + 1)}</td>
      <td><span class="badge badge-${r.mode}">${r.mode}</span></td>
      <td><b style="color:${r.score >= 90 ? '#10b981' : r.score >= 70 ? '#0ea5e9' : '#f59e0b'}">${r.score}/100</b></td>
      <td>${r.date}</td>
      <td><span class="badge badge-done">✓ Done</span></td>
    </tr>`).join('');
}

// ============== RENDER UPCOMING ==============
function renderUpcomingLabs() {
  const el = document.getElementById('upcomingLabsList');
  if (!el) return;
  const s = SESSION;
  const branch = s.branch || 'CSE';
  const allLabs = NLTSDP && NLTSDP.labs && NLTSDP.labs[branch]
    ? Object.values(NLTSDP.labs[branch]).flat()
    : [];
  const completed = (s.completedLabs || []).map(c => c.labId);
  const upcoming = allLabs.filter(l => !completed.includes(l.id)).slice(0, 5);

  if (upcoming.length === 0) {
    el.innerHTML = `<div style="color:var(--text-dim);font-size:13px;padding:16px 0;text-align:center;">🎉 All labs are completed!</div>`;
    return;
  }
  el.innerHTML = upcoming.map(u => `
    <div class="timeline-item">
      <div class="timeline-dot" style="background:#0ea5e9"></div>
      <div class="timeline-content">
        <div class="timeline-title">${u.name}</div>
        <div class="timeline-sub">Sem ${u.semester} · ${Object.keys(u.modes).join('/')}</div>
      </div>
      <button class="btn-sm btn-outline-sm" onclick="showSection('labs')">Start</button>
    </div>`).join('');
}

// ============== ANNOUNCEMENTS ==============
function renderAnnouncements() {
  const el = document.getElementById('announcementsList');
  if (!el) return;
  const anns = NLTSDP?.student?.announcements || [{
    title: 'Welcome to the Portal 🎉',
    content: 'Explore labs, set up your profile, and start your first lab!',
    category: 'update', date: 'Today', important: true
  }];
  const types = { exam: '🗓️', resource: '📚', update: '🔔' };
  el.innerHTML = anns.map(a => `
    <div class="notif-item ${a.important ? 'unread' : ''}">
      <div class="notif-icon" style="background:rgba(14,165,233,0.1)">${types[a.category] || '📢'}</div>
      <div class="notif-body">
        <div class="notif-title">${a.title}${a.important ? ' <span class="badge badge-hard">Important</span>' : ''}</div>
        <div class="notif-text">${a.content}</div>
        <div class="notif-time">${a.date}</div>
      </div>
    </div>`).join('');
}

// ============== RENDER LABS ==============
let currentYear = 1, currentDiff = 'all';
function filterYear(btn, year) {
  document.querySelectorAll('.year-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  currentYear = year;
  renderLabs(year, currentDiff);
}
function filterDiff(btn, diff) {
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active', 'easy', 'medium', 'hard'));
  btn.classList.add('active');
  if (diff !== 'all') btn.classList.add(diff);
  currentDiff = diff;
  renderLabs(currentYear, diff);
}

function renderLabs(year, diff) {
  const grid = document.getElementById('labCardsGrid');
  if (!grid) return;

  const branch = SESSION.branch || 'CSE';
  const yearKey = `year${year}`;
  const labs = (NLTSDP?.labs?.[branch]?.[yearKey]) || (NLTSDP?.labs?.CSE?.[yearKey]) || [];
  const completed = (SESSION.completedLabs || []).map(c => c.labId);
  
  // Update subtitle based on current branch
  const subtitle = document.getElementById('labsSubtitle');
  if (subtitle) {
    const branchNames = { 'CSE': 'Computer Science & Engineering', 'ECE': 'Electronics & Communication', 'ME': 'Mechanical Engineering', 'Biotechnology': 'Biotechnology', 'Civil': 'Civil Engineering' };
    subtitle.textContent = `All labs for ${branchNames[branch] || branch} – 4 Year Curriculum`;
  }

  // Build lab cards
  let labCards = labs.map(lab => {
    // Skip biochemistry lab from regular rendering - it gets special treatment
    if (lab.id === 'bt-y1-1' && branch === 'Biotechnology' && year === 1) {
      return '';
    }

    const isDone = completed.includes(lab.id);
    const modes = Object.keys(lab.modes);
    const colors = { '💻': '#0ea5e9', '🌐': '#10b981', '🗄️': '#f59e0b', '🌲': '#6366f1', '⚙️': '#ec4899', '📡': '#06b6d4', '🗃️': '#f97316', '🚀': '#14b8a6', '🧪': '#8b5cf6', '☁️': '#0ea5e9', '🤖': '#6366f1', '🔒': '#ef4444', '🫀': '#ec4899', '✈️': '#0ea5e9', '🚗': '#f59e0b', '🧬': '#10b981', '💊': '#6366f1' };
    const bg = colors[lab.icon] || '#0ea5e9';
    const modePills = modes.map(m => `<span class="badge badge-${m}" style="cursor:pointer" onclick="showLabDetail('${lab.id}','${m}')">${m.charAt(0).toUpperCase() + m.slice(1)}</span>`).join(' ');
    
    // Calculate duration - handle both old and new data formats
    const durationStr = Object.values(lab.modes).map(m => {
      const hrs = m.duration || m.totalHours || 14;
      return hrs + 'h';
    }).join('/');

    return `<div class="lab-card">
      <div class="lab-card-header">
        <div class="lab-card-icon" style="background:${bg}22">${lab.icon}</div>
        <div class="lab-card-badges">
          <span class="badge badge-yr">Sem ${lab.semester}</span>
          ${isDone ? '<span class="badge badge-done">✓ Complete</span>' : ''}
        </div>
      </div>
      <div class="lab-card-body">
        <div class="lab-card-title">${lab.name}</div>
        <div class="lab-card-desc">${lab.tags.map(t => `<span style="background:var(--input-bg);padding:2px 7px;border-radius:4px;font-size:10px;margin-right:4px">${t}</span>`).join('')}</div>
        <div class="lab-meta">
          <div class="lab-meta-item">⏱️ ${durationStr}</div>
        </div>
        <div style="margin-top:10px">${modePills}</div>
      </div>
      <div class="lab-card-footer">
        <button class="btn-sm btn-primary-sm" onclick="showLabDetail('${lab.id}','medium')">${isDone ? '↩ Review' : '▶ Start Lab'}</button>
        <button class="btn-sm btn-outline-sm" onclick="showToast('Materials','Lab materials will be available soon','info')">📁 Notes</button>
      </div>
    </div>`;
  });

  // Add special featured biochemistry enrollment card for Biotechnology students in year 1
  let enrollmentCard = '';
  if (branch === 'Biotechnology' && year === 1) {
    enrollmentCard = `
      <div class="lab-card" style="border: 2px solid #10b981; background: linear-gradient(135deg, rgba(16,185,129,0.05), rgba(16,185,129,0.02))">
        <div class="lab-card-header">
          <div class="lab-card-icon" style="background:#10b98122">🧬</div>
          <div class="lab-card-badges">
            <span class="badge" style="background: rgba(16,185,129,0.2); color: #10b981;">⭐ NEW</span>
            <span class="badge badge-yr">Enroll Now</span>
          </div>
        </div>
        <div class="lab-card-body">
          <div class="lab-card-title">Basic Biochemistry Lab – Complete Program</div>
          <div class="lab-card-desc">
            <span style="background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(99,102,241,0.15)); padding: 4px 10px; border-radius: 4px; font-size: 11px; margin-right: 4px; color: #10b981; font-weight: 600;">3 DIFFICULTY LEVELS</span>
            <span style="background: var(--input-bg); padding: 2px 7px; border-radius: 4px; font-size: 10px; margin-right: 4px">14-22 hours</span>
          </div>
          <div class="lab-meta" style="margin-top: 10px">
            <div style="color: #cbd5e1; font-size: 13px; margin-bottom: 8px">🟢 Easy (14h) | 🟡 Medium (18h) | 🔴 Hard (22h)</div>
          </div>
        </div>
        <div class="lab-card-footer">
          <button class="btn-sm btn-primary-sm" onclick="navigateToEnrollment()" style="background: linear-gradient(135deg, #10b981, #059669)">📝 Enroll Now</button>
          <button class="btn-sm btn-outline-sm" onclick="showToast('Info','Choose your difficulty level on enrollment page!','info')">ℹ️ Learn More</button>
        </div>
      </div>
    `;
  }

  // Combine enrollment card with lab cards (filter out empty strings)
  const filteredLabCards = labCards.filter(card => card.trim() !== '');
  const allCards = enrollmentCard + filteredLabCards.join('');
  grid.innerHTML = allCards || `<div class="empty-state"><div class="empty-icon">🔬</div><h3>${branch} Sem ${year} labs loading...</h3><p>Data will appear shortly.</p></div>`;
}

// ---- Lab detail / simulation ----
function showLabDetail(labId, mode) {
  let lab = null;
  for (const branch of Object.values(NLTSDP?.labs || {})) {
    for (const yearLabs of Object.values(branch)) {
      const found = yearLabs.find(l => l.id === labId);
      if (found) { lab = found; break; }
    }
    if (lab) break;
  }
  if (!lab) { showToast('Lab', 'Lab details are loading...', 'info'); return; }

  // Special handling for biochemistry lab - show full interface
  if (labId === 'bt-y1-1') {
    showBiochemistryLabInterface(lab, mode);
    return;
  }

  const modeData = lab.modes[mode] || lab.modes.easy || {};
  // Show a simulation modal for other labs
  showLabModal(lab, mode, modeData);
}

function showBiochemistryLabInterface(lab, defaultMode = 'easy') {
  let existing = document.getElementById('biochemLabInterface');
  if (existing) existing.remove();

  const container = document.createElement('div');
  container.id = 'biochemLabInterface';
  container.style.cssText = `
    position: fixed;
    inset: 0;
    background: linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95));
    z-index: 9999;
    overflow-y: auto;
    padding: 20px;
  `;

  container.innerHTML = `
    <div style="max-width: 1400px; margin: 0 auto;">
      <!-- Close Button -->
      <button onclick="document.getElementById('biochemLabInterface').remove()" 
        style="
          position: fixed; 
          top: 20px; 
          right: 20px; 
          background: linear-gradient(135deg, rgba(16,185,129,0.2), rgba(168,85,247,0.2));
          border: 1px solid rgba(200,200,200,0.3); 
          color: #e2e8f0; 
          width: 45px; 
          height: 45px; 
          border-radius: 10px; 
          font-size: 22px; 
          cursor: pointer; 
          z-index: 10000;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
        "
        onmouseover="this.style.background = 'linear-gradient(135deg, rgba(239,68,68,0.3), rgba(236,76,153,0.2))'; this.style.transform = 'rotate(90deg) scale(1.1)';"
        onmouseout="this.style.background = 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(168,85,247,0.2))'; this.style.transform = 'rotate(0) scale(1)';">
        ✕
      </button>

      <!-- Header -->
      <div style="margin-bottom: 50px; text-align: center; animation: fadeInDown 0.8s ease;">
        <div style="font-size: 48px; margin-bottom: 16px; animation: pulse 2s ease-in-out infinite;">🔬</div>
        <h1 style="font-size: 42px; color: #e2e8f0; margin-bottom: 12px; font-weight: 900; background: linear-gradient(135deg, #e2e8f0, #cbd5e1); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
          ${lab.name}
        </h1>
        <p style="color: #94a3b8; font-size: 17px; max-width: 600px; margin: 0 auto; line-height: 1.6;">
          Choose your difficulty level and explore the complete curriculum with hands-on practicals and comprehensive theory modules
        </p>
      </div>

      <!-- Mode Selector -->
      <div style="display: flex; gap: 16px; margin-bottom: 50px; justify-content: center; flex-wrap: wrap; animation: fadeInUp 0.6s ease 0.2s backwards;">
        <button class="mode-selector-btn easy active" onclick="switchBiochemMode('easy')" style="animation-delay: 0.1s;">
          🟢 EASY (14h)
        </button>
        <button class="mode-selector-btn medium" onclick="switchBiochemMode('medium')" style="animation-delay: 0.2s;">
          🟡 MEDIUM (18h)
        </button>
        <button class="mode-selector-btn hard" onclick="switchBiochemMode('hard')" style="animation-delay: 0.3s;">
          🔴 HARD (22h)
        </button>
      </div>

      <!-- Complete Lab Button -->
      <div style="display: flex; gap: 12px; justify-content: center; align-items: center; padding: 30px 0 20px; border-top: 1px solid rgba(148,163,184,0.2); margin: 40px 0 30px;">
        <button onclick="completebiochemLab('${defaultMode}')" 
          style="
            padding: 14px 40px;
            background: linear-gradient(135deg, #10b981, #059669);
            border: none;
            border-radius: 10px;
            color: white;
            font-weight: 700;
            font-size: 16px;
            cursor: pointer;
            transition: all 0.3s ease;
          "
          onmouseover="this.style.transform = 'translateY(-3px)'; this.style.boxShadow = '0 12px 24px rgba(16,185,129,0.4)';"
          onmouseout="this.style.transform = 'translateY(0)'; this.style.boxShadow = 'none';">
          ✓ Complete Lab & Get Score
        </button>
      </div>

      <!-- Content Container -->
      <div id="biochemModeContent"></div>
    </div>

    <style>
      @keyframes fadeInDown {
        from {
          opacity: 0;
          transform: translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
      }

      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translateX(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes glow {
        0%, 100% { box-shadow: 0 0 20px rgba(16,185,129,0.3); }
        50% { box-shadow: 0 0 30px rgba(16,185,129,0.5); }
      }

      .mode-selector-btn {
        padding: 14px 28px;
        border-radius: 10px;
        border: 2px solid;
        background: rgba(255,255,255,0.03);
        color: #cbd5e1;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        animation: slideIn 0.5s ease forwards;
      }

      .mode-selector-btn::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, transparent, rgba(255,255,255,0.1), transparent);
        translate: -100%;
        transition: translate 0.6s;
      }

      .mode-selector-btn:hover::before {
        translate: 100%;
      }

      .mode-selector-btn.easy {
        border-color: rgba(16,185,129,0.4);
      }

      .mode-selector-btn.easy:hover {
        transform: translateY(-3px);
        border-color: #10b981;
        background: linear-gradient(135deg, rgba(16,185,129,0.25), rgba(16,185,129,0.1));
        color: #10b981;
        box-shadow: 0 8px 24px rgba(16,185,129,0.3), 0 0 20px rgba(16,185,129,0.2);
      }

      .mode-selector-btn.easy.active {
        border-color: #10b981;
        background: linear-gradient(135deg, rgba(16,185,129,0.3), rgba(16,185,129,0.15));
        color: #10b981;
        box-shadow: 0 0 30px rgba(16,185,129,0.4);
        animation: glow 2s ease-in-out infinite;
      }

      .mode-selector-btn.medium {
        border-color: rgba(245,158,11,0.4);
      }

      .mode-selector-btn.medium:hover {
        transform: translateY(-3px);
        border-color: #f59e0b;
        background: linear-gradient(135deg, rgba(245,158,11,0.25), rgba(245,158,11,0.1));
        color: #f59e0b;
        box-shadow: 0 8px 24px rgba(245,158,11,0.3), 0 0 20px rgba(245,158,11,0.2);
      }

      .mode-selector-btn.medium.active {
        border-color: #f59e0b;
        background: linear-gradient(135deg, rgba(245,158,11,0.3), rgba(245,158,11,0.15));
        color: #f59e0b;
        box-shadow: 0 0 30px rgba(245,158,11,0.4);
        animation: glow 2s ease-in-out infinite;
      }

      .mode-selector-btn.hard {
        border-color: rgba(239,68,68,0.4);
      }

      .mode-selector-btn.hard:hover {
        transform: translateY(-3px);
        border-color: #ef4444;
        background: linear-gradient(135deg, rgba(239,68,68,0.25), rgba(239,68,68,0.1));
        color: #ef4444;
        box-shadow: 0 8px 24px rgba(239,68,68,0.3), 0 0 20px rgba(239,68,68,0.2);
      }

      .mode-selector-btn.hard.active {
        border-color: #ef4444;
        background: linear-gradient(135deg, rgba(239,68,68,0.3), rgba(239,68,68,0.15));
        color: #ef4444;
        box-shadow: 0 0 30px rgba(239,68,68,0.4);
        animation: glow 2s ease-in-out infinite;
      }

      .biochem-overview {
        background: linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.6));
        border: 1px solid rgba(16,185,129,0.2);
        border-radius: 16px;
        padding: 32px;
        margin-bottom: 30px;
        animation: fadeInUp 0.6s ease 0.1s backwards;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05);
      }

      .overview-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 16px;
        margin-bottom: 24px;
      }

      .overview-card {
        background: linear-gradient(135deg, rgba(16,185,129,0.1), rgba(10,136,100,0.05));
        border: 1px solid rgba(16,185,129,0.3);
        border-radius: 12px;
        padding: 20px;
        text-align: center;
        animation: fadeInUp 0.6s ease backwards;
        transition: all 0.3s ease;
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }

      .overview-card::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at top right, rgba(16,185,129,0.2), transparent);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .overview-card:hover {
        transform: translateY(-8px);
        border-color: #10b981;
        box-shadow: 0 12px 32px rgba(16,185,129,0.25);
      }

      .overview-card:hover::before {
        opacity: 1;
      }

      .overview-card-value {
        font-size: 32px;
        font-weight: 800;
        background: linear-gradient(135deg, #10b981, #06d6a0);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 8px;
        animation: pulse 2s ease-in-out infinite;
      }

      .overview-card-label {
        font-size: 12px;
        color: #94a3b8;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-weight: 600;
      }

      .session-card {
        background: linear-gradient(135deg, rgba(30,41,59,0.7), rgba(15,23,42,0.5));
        border: 1px solid rgba(148,163,184,0.15);
        border-radius: 14px;
        overflow: hidden;
        margin-bottom: 20px;
        animation: fadeInUp 0.6s ease backwards;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      }

      .session-card:hover {
        border-color: rgba(148,163,184,0.3);
        box-shadow: 0 20px 50px rgba(16,185,129,0.15);
        transform: translateY(-4px);
      }

      .session-header {
        background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(99,102,241,0.1));
        padding: 20px 24px;
        border-bottom: 1px solid rgba(148,163,184,0.1);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .session-title {
        color: #e2e8f0;
        font-size: 18px;
        font-weight: 700;
      }

      .session-duration {
        color: #10b981;
        font-size: 13px;
        font-weight: 600;
        background: rgba(16,185,129,0.1);
        padding: 4px 12px;
        border-radius: 6px;
      }

      .session-body {
        padding: 24px;
      }

      .objectives-list {
        margin-bottom: 24px;
      }

      .objectives-title {
        color: #10b981;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 12px;
      }

      .objectives-list ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }

      .objectives-list li {
        color: #cbd5e1;
        font-size: 14px;
        padding: 8px 0 8px 24px;
        position: relative;
        animation: slideIn 0.4s ease backwards;
        transition: all 0.3s ease;
        cursor: default;
      }

      .objectives-list li:hover {
        color: #e2e8f0;
        padding-left: 28px;
      }

      .objectives-list li:before {
        content: "✓";
        position: absolute;
        left: 0;
        color: #10b981;
        font-weight: bold;
        font-size: 16px;
      }

      .batches-section {
        margin-top: 24px;
        padding-top: 24px;
        border-top: 1px solid rgba(148,163,184,0.1);
      }

      .batches-title {
        color: #10b981;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 12px;
      }

      .batch-item {
        background: linear-gradient(135deg, rgba(16,185,129,0.08), rgba(99,102,241,0.05));
        border: 1px solid rgba(148,163,184,0.1);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        animation: fadeInUp 0.5s ease backwards;
        transition: all 0.3s ease;
      }

      .batch-item:hover {
        border-color: rgba(16,185,129,0.3);
        background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(99,102,241,0.1));
        box-shadow: 0 8px 20px rgba(16,185,129,0.15);
        transform: translateX(4px);
      }

      .batch-time {
        color: #cbd5e1;
        font-size: 14px;
        font-weight: 600;
      }

      .batch-capacity {
        color: #94a3b8;
        font-size: 12px;
        margin-top: 2px;
      }

      .enroll-btn {
        padding: 10px 20px;
        border-radius: 8px;
        border: none;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        font-weight: 700;
        font-size: 12px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .enroll-btn::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        translate: -100%;
        transition: translate 0.6s;
      }

      .enroll-btn:hover::before {
        translate: 100%;
      }

      .enroll-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(16,185,129,0.4);
      }

      .enroll-btn:active {
        transform: translateY(-1px);
      }

      .modules-container {
        background: linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.6));
        border: 1px solid rgba(99,102,241,0.2);
        border-radius: 16px;
        padding: 32px;
        margin-bottom: 40px;
        animation: fadeInUp 0.6s ease 0.2s backwards;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05);
      }

      .modules-title {
        color: #e2e8f0;
        font-size: 20px;
        font-weight: 800;
        margin-bottom: 20px;
        background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .modules-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 16px;
      }

      .module-item {
        background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.05));
        border: 1px solid rgba(99,102,241,0.3);
        border-radius: 12px;
        padding: 20px;
        animation: fadeInUp 0.5s ease backwards;
        transition: all 0.3s ease;
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }

      .module-item::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at top right, rgba(99,102,241,0.2), transparent);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .module-item:hover {
        border-color: #6366f1;
        background: linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.1));
        transform: translateY(-6px);
        box-shadow: 0 12px 32px rgba(99,102,241,0.25);
      }

      .module-item:hover::before {
        opacity: 1;
      }

      .module-name {
        color: #cbd5e1;
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 8px;
      }

      .module-hours {
        color: #94a3b8;
        font-size: 13px;
        font-weight: 600;
      }

      .assessment-container {
        background: linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.6));
        border: 1px solid rgba(239,68,68,0.2);
        border-radius: 16px;
        padding: 32px;
        margin-bottom: 40px;
        animation: fadeInUp 0.6s ease 0.3s backwards;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05);
      }

      .assessment-title {
        color: #e2e8f0;
        font-size: 20px;
        font-weight: 800;
        margin-bottom: 20px;
        background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .assessment-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 16px;
      }

      .assessment-item {
        background: linear-gradient(135deg, rgba(239,68,68,0.1), rgba(236,76,153,0.05));
        border: 1px solid rgba(239,68,68,0.3);
        border-radius: 12px;
        padding: 20px;
        animation: fadeInUp 0.5s ease backwards;
        transition: all 0.3s ease;
        cursor: pointer;
        text-align: center;
      }

      .assessment-item:hover {
        border-color: #ef4444;
        background: linear-gradient(135deg, rgba(239,68,68,0.2), rgba(236,76,153,0.1));
        transform: translateY(-6px);
        box-shadow: 0 12px 32px rgba(239,68,68,0.25);
      }

      .assessment-name {
        color: #cbd5e1;
        font-size: 13px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 12px;
      }

      .assessment-marks {
        background: linear-gradient(135deg, #10b981, #06d6a0);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-size: 28px;
        font-weight: 900;
        margin-bottom: 8px;
      }

      .assessment-percentage {
        color: #94a3b8;
        font-size: 12px;
        font-weight: 600;
      }

      .resources-container {
        background: linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.6));
        border: 1px solid rgba(245,158,11,0.2);
        border-radius: 16px;
        padding: 32px;
        margin-bottom: 40px;
        animation: fadeInUp 0.6s ease 0.4s backwards;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05);
      }

      .resources-title {
        color: #e2e8f0;
        font-size: 20px;
        font-weight: 800;
        margin-bottom: 20px;
        background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .resources-list {
        display: grid;
        gap: 12px;
      }

      .resource-item {
        display: flex;
        align-items: center;
        gap: 16px;
        color: #cbd5e1;
        font-size: 14px;
        padding: 12px 16px;
        background: rgba(15,23,42,0.4);
        border-radius: 8px;
        animation: slideIn 0.4s ease backwards;
        transition: all 0.3s ease;
        cursor: pointer;
      }

      .resource-item:hover {
        background: rgba(245,158,11,0.15);
        padding-left: 20px;
        color: #f59e0b;
      }

      .resource-icon {
        width: 32px;
        height: 32px;
        background: linear-gradient(135deg, rgba(245,158,11,0.2), rgba(250,204,21,0.1));
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #f59e0b;
        font-size: 16px;
        flex-shrink: 0;
      }

      .instructor-info {
        background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(10,136,100,0.08));
        border-left: 4px solid #10b981;
        border-radius: 12px;
        padding: 20px 24px;
        margin-top: 40px;
        font-size: 14px;
        animation: fadeInUp 0.6s ease 0.5s backwards;
        box-shadow: 0 8px 20px rgba(16,185,129,0.15);
      }

      .instructor-label {
        color: #94a3b8;
        margin-bottom: 8px;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .instructor-name {
        color: #e2e8f0;
        font-weight: 700;
        font-size: 16px;
        margin-bottom: 8px;
      }

      .instructor-contact {
        color: #94a3b8;
        font-size: 13px;
        line-height: 1.6;
      }
    </style>
  `;

  document.body.appendChild(container);

  // Render the default mode
  renderBiochemistryMode(lab, defaultMode);
}

function renderBiochemistryMode(lab, mode) {
  const modeData = lab.modes[mode];
  const contentDiv = document.getElementById('biochemModeContent');
  if (!contentDiv) return;

  // Update button states
  document.querySelectorAll('.mode-selector-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`.mode-selector-btn.${mode}`)?.classList.add('active');

  let html = `
    <!-- Overview -->
    <div class="biochem-overview">
      <div class="overview-grid">
        <div class="overview-card" style="animation-delay: 0.2s;">
          <div class="overview-card-value">${modeData.totalHours}</div>
          <div class="overview-card-label">Total Hours</div>
        </div>
        <div class="overview-card" style="animation-delay: 0.3s;">
          <div class="overview-card-value">${modeData.practical.hours}</div>
          <div class="overview-card-label">Lab Hours</div>
        </div>
        <div class="overview-card" style="animation-delay: 0.4s;">
          <div class="overview-card-value">${modeData.theory.hours}</div>
          <div class="overview-card-label">Theory Hours</div>
        </div>
        <div class="overview-card" style="animation-delay: 0.5s;">
          <div class="overview-card-value">${modeData.assessment.grandTotal}</div>
          <div class="overview-card-label">Max Marks</div>
        </div>
      </div>
      <p style="color: #cbd5e1; line-height: 1.6; font-size: 14px; margin: 0;">${modeData.description}</p>
    </div>

    <!-- Practical Sessions -->
    <div style="animation: fadeInUp 0.6s ease 0.3s backwards;">
      <h2 style="color: #e2e8f0; font-size: 24px; font-weight: 800; margin: 40px 0 24px 0; background: linear-gradient(135deg, #cbd5e1, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; letter-spacing: 0.5px; text-transform: uppercase; font-size: 13px; color: #10b981; font-weight: 700;">
        ⚗️  PRACTICAL SESSIONS (${modeData.practical.hours} hours)
      </h2>
      <div style="margin-bottom: 40px;">
  `;

  // Render sessions
  modeData.practical.sessions.forEach((session, idx) => {
    html += `
      <div class="session-card" style="animation-delay: ${0.3 + (idx * 0.1)}s;">
        <div class="session-header">
          <div class="session-title">Session ${session.number}: ${session.title}</div>
          <div class="session-duration">⏱️ ${session.duration}</div>
        </div>
        <div class="session-body">
          <div class="objectives-list">
            <div class="objectives-title">🎯 Learning Objectives</div>
            <ul>
              ${session.objectives.map((obj, i) => `<li style="animation-delay: ${0.3 + (idx * 0.1) + (i * 0.05)}s;">${obj}</li>`).join('')}
            </ul>
          </div>
          <div class="batches-section">
            <div class="batches-title">📅 Available Batches</div>
            ${session.batches.map((batch, i) => `
              <div class="batch-item" style="animation-delay: ${0.4 + (idx * 0.1) + (i * 0.05)}s;">
                <div>
                  <div class="batch-time">📅 ${batch.days} | 🕐 ${batch.time}</div>
                  <div class="batch-capacity">${batch.enrolled || 0}/${batch.capacity} Students Enrolled</div>
                </div>
                <button class="enroll-btn" onclick="enrollBatch('${batch.id}', '${modeData.id}', '${session.title}')">Enroll</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  });

  html += `
      </div>
    </div>

    <!-- Theory Modules -->
    <div style="animation: fadeInUp 0.6s ease 0.4s backwards;">
      <h2 style="color: #e2e8f0; font-size: 24px; font-weight: 800; margin: 40px 0 24px 0; background: linear-gradient(135deg, #cbd5e1, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; letter-spacing: 0.5px; text-transform: uppercase; font-size: 13px; color: #6366f1; font-weight: 700;">
        📚 THEORY MODULES (${modeData.theory.hours} hours)
      </h2>
      <div class="modules-container">
        <div class="modules-grid">
          ${modeData.theory.modules.map((mod, idx) => `
            <div class="module-item" style="animation-delay: ${0.5 + (idx * 0.1)}s;">
              <div class="module-name">${mod.title}</div>
              <div class="module-hours">📖 ${mod.hours}h</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Assessment
  html += `
    <div style="animation: fadeInUp 0.6s ease 0.5s backwards;">
      <h2 style="color: #e2e8f0; font-size: 24px; font-weight: 800; margin: 40px 0 24px 0; background: linear-gradient(135deg, #cbd5e1, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; letter-spacing: 0.5px; text-transform: uppercase; font-size: 13px; color: #ef4444; font-weight: 700;">
        🏆 ASSESSMENT CRITERIA
      </h2>
      <div class="assessment-container">
        <div class="assessment-grid">
  `;

  // Add practical assessment items
  let assessmentIdx = 0;
  if (modeData.assessment.practical) {
    Object.entries(modeData.assessment.practical).forEach(([key, value]) => {
      if (key !== 'total') {
        const displayName = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
        html += `
          <div class="assessment-item" style="animation-delay: ${0.6 + (assessmentIdx * 0.08)}s;">
            <div class="assessment-name">${displayName}</div>
            <div class="assessment-marks">${value}</div>
            <div class="assessment-percentage">${Math.round((value / modeData.assessment.grandTotal) * 100)}%</div>
          </div>
        `;
        assessmentIdx++;
      }
    });
  }

  // Add theory assessment items
  if (modeData.assessment.theory) {
    Object.entries(modeData.assessment.theory).forEach(([key, value]) => {
      if (key !== 'total') {
        const displayName = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
        html += `
          <div class="assessment-item" style="animation-delay: ${0.6 + (assessmentIdx * 0.08)}s;">
            <div class="assessment-name">${displayName}</div>
            <div class="assessment-marks">${value}</div>
            <div class="assessment-percentage">${Math.round((value / modeData.assessment.grandTotal) * 100)}%</div>
          </div>
        `;
        assessmentIdx++;
      }
    });
  }

  html += `
        </div>
      </div>
    </div>
  `;

  // Resources
  html += `
    <div style="animation: fadeInUp 0.6s ease 0.6s backwards;">
      <h2 style="color: #e2e8f0; font-size: 24px; font-weight: 800; margin: 40px 0 24px 0; background: linear-gradient(135deg, #cbd5e1, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; letter-spacing: 0.5px; text-transform: uppercase; font-size: 13px; color: #f59e0b; font-weight: 700;">
        📦 RESOURCES PROVIDED
      </h2>
      <div class="resources-container">
        <div class="resources-list">
          ${modeData.resources.map((resource, idx) => `
            <div class="resource-item" style="animation-delay: ${0.7 + (idx * 0.1)}s;">
              <div class="resource-icon">📄</div>
              <span>${resource}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Instructor Info
  html += `
    <div class="instructor-info">
      <div class="instructor-label">👨‍🏫 Lab Instructor & Support</div>
      <div class="instructor-name">${lab.instructor}</div>
      <div class="instructor-contact">📍 ${lab.location}<br>📧 ${lab.contact}</div>
    </div>
  `;

  contentDiv.innerHTML = html;
}

// Switch between modes
window.switchBiochemMode = function(mode) {
  let lab = null;
  for (const branch of Object.values(NLTSDP?.labs || {})) {
    for (const yearLabs of Object.values(branch)) {
      const found = yearLabs.find(l => l.id === 'bt-y1-1');
      if (found) { lab = found; break; }
    }
    if (lab) break;
  }
  if (lab) renderBiochemistryMode(lab, mode);
};

// Enroll in batch function
window.enrollBatch = function(batchId, mode, sessionTitle) {
  const btn = event.target;
  btn.style.background = '#64748b';
  btn.disabled = true;
  btn.textContent = 'Enrolled';
  
  localStorage.setItem('biochem_enrollment_' + batchId, JSON.stringify({
    batchId: batchId,
    mode: mode,
    sessionTitle: sessionTitle,
    enrollmentDate: new Date().toISOString()
  }));

  showToast('Success', `Enrolled in ${sessionTitle}!`, 'success');
};

// Complete Biochemistry Lab
window.completebiochemLab = function(mode) {
  // Close the interface
  document.getElementById('biochemLabInterface')?.remove();

  // Generate score based on mode
  const scores = {
    easy: { min: 85, max: 98 },
    medium: { min: 72, max: 92 },
    hard: { min: 62, max: 88 }
  };

  const range = scores[mode] || scores.easy;
  const score = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  const passed = score >= 70;
  
  // Show completion modal
  showLabCompletionModal('bt-y1-1', mode, score, passed);
};

function showLabCompletionModal(labId, mode, score, passed) {
  const modal = document.createElement('div');
  modal.id = 'labCompletionModal';
  modal.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.8);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.3s ease;
  `;

  const statusColor = passed ? '#10b981' : '#f59e0b';
  const statusText = passed ? '✓ PASSED' : '⚠ NEEDS IMPROVEMENT';
  const certificateMsg = passed ? '🏆 You have earned a certificate!' : '📋 Complete again to earn certificate (70+ required)';

  modal.innerHTML = `
    <div style="
      background: linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95));
      border: 1px solid rgba(16,185,129,0.3);
      border-radius: 20px;
      padding: 48px;
      max-width: 500px;
      width: 100%;
      text-align: center;
      animation: slideUp 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    ">
      <div style="font-size: 60px; margin-bottom: 20px; animation: bounce 0.8s ease;">
        ${passed ? '🎉' : '📚'}
      </div>

      <h2 style="font-size: 28px; color: #e2e8f0; margin-bottom: 16px; font-weight: 900;">
        Lab Completed!
      </h2>

      <div style="
        background: linear-gradient(135deg, ${passed ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}, transparent);
        border: 1px solid ${statusColor};
        border-radius: 12px;
        padding: 24px;
        margin: 24px 0;
      ">
        <div style="color: ${statusColor}; font-size: 14px; font-weight: 700; text-transform: uppercase; margin-bottom: 12px; letter-spacing: 1px;">
          ${statusText}
        </div>
        <div style="
          font-size: 56px;
          font-weight: 900;
          background: linear-gradient(135deg, ${statusColor}, ${statusColor}88);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        ">
          ${score}/100
        </div>
        <div style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">
          Final Score
        </div>
      </div>

      <div style="
        background: rgba(16,185,129,0.1);
        border: 1px solid rgba(16,185,129,0.3);
        border-radius: 12px;
        padding: 16px;
        margin-bottom: 24px;
        color: #cbd5e1;
        font-size: 14px;
        line-height: 1.6;
      ">
        <div style="font-weight: 700; margin-bottom: 8px;">📅 Completion Details</div>
        <div>Date: ${new Date().toLocaleDateString('en-IN')}</div>
        <div>Mode: ${mode.charAt(0).toUpperCase() + mode.slice(1)}</div>
        <div style="color: ${statusColor}; font-weight: 700; margin-top: 8px;">
          ${certificateMsg}
        </div>
      </div>

      <div style="display: flex; gap: 12px; margin-bottom: 16px;">
        <button onclick="saveLabCompletion('bt-y1-1', '${mode}', ${score}); document.getElementById('labCompletionModal').remove();" 
          style="
            flex: 1;
            padding: 14px;
            background: linear-gradient(135deg, #10b981, #059669);
            border: none;
            border-radius: 10px;
            color: white;
            font-weight: 700;
            font-size: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
          "
          onmouseover="this.style.transform = 'translateY(-3px)'; this.style.boxShadow = '0 12px 24px rgba(16,185,129,0.3)';"
          onmouseout="this.style.transform = 'translateY(0)'; this.style.boxShadow = 'none';">
          ✓ Save Results
        </button>
        <button onclick="document.getElementById('labCompletionModal').remove();"
          style="
            flex: 1;
            padding: 14px;
            background: rgba(30,41,59,0.6);
            border: 1px solid rgba(148,163,184,0.2);
            border-radius: 10px;
            color: #cbd5e1;
            font-weight: 700;
            font-size: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
          "
          onmouseover="this.style.borderColor = 'rgba(148,163,184,0.4)'; this.style.background = 'rgba(30,41,59,0.8)';"
          onmouseout="this.style.borderColor = 'rgba(148,163,184,0.2)'; this.style.background = 'rgba(30,41,59,0.6)';">
          Close
        </button>
      </div>

      <div style="font-size: 12px; color: #94a3b8;">
        Results have been recorded for your progress tracking
      </div>
    </div>

    <style>
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
    </style>
  `;

  document.body.appendChild(modal);
}

window.saveLabCompletion = function(labId, mode, score) {
  const passed = score >= 70;
  
  // Create completion record
  const completion = {
    labId: labId,
    mode: mode,
    score: score,
    date: new Date().toLocaleDateString('en-IN'),
    timestamp: new Date().toISOString(),
    passed: passed,
    certificateId: passed ? `CERT-${labId}-${mode}-${Date.now()}` : null
  };

  // Get current session
  const s = getSession();
  if (!s.completedLabs) s.completedLabs = [];
  
  // Check if lab already completed in this mode
  const existingIdx = s.completedLabs.findIndex(l => l.labId === labId && l.mode === mode);
  if (existingIdx >= 0) {
    s.completedLabs[existingIdx] = completion;
  } else {
    s.completedLabs.push(completion);
  }

  // Update stats
  const passedLabs = s.completedLabs.filter(l => l.passed).length;
  s.stats.labsCompleted = passedLabs;
  s.stats.labsPending = Math.max(0, 3 - s.completedLabs.length);
  s.stats.overallScore = (s.completedLabs.reduce((sum, l) => sum + l.score, 0) / s.completedLabs.length).toFixed(1);
  s.stats.certificates = passedLabs;
  s.stats.labHours = (s.stats.labHours || 0) + (mode === 'easy' ? 14 : mode === 'medium' ? 18 : 22);
  s.stats.dayStreak = (s.stats.dayStreak || 0) + 1;

  // Save session
  saveSession(s);
  applyUserSession();

  // Show success message
  showToast('Lab Completed', `Your score of ${score}/100 has been recorded!`, 'success');

  // Refresh dashboard if visible
  renderLabs(currentYear, currentDiff);
  renderProgress();
  renderCertificates();
};

function showLabModal(lab, mode, modeData) {
  let existing = document.getElementById('labModal');
  if (existing) existing.remove();

  // Handle both old and new data formats
  const duration = modeData.duration || modeData.totalHours || 3;
  const topics = modeData.topics || [];
  const skills = modeData.skills || 'Lab Technique';

  const modal = document.createElement('div');
  modal.id = 'labModal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
  modal.innerHTML = `
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:20px;padding:32px;max-width:600px;width:100%;max-height:85vh;overflow-y:auto;position:relative">
      <button onclick="document.getElementById('labModal').remove()" style="position:absolute;top:16px;right:16px;background:none;border:none;color:var(--text-muted);font-size:20px;cursor:pointer;">✕</button>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px">
        <div style="font-size:32px">${lab.icon}</div>
        <div>
          <h2 style="font-size:20px;font-weight:800">${lab.name}</h2>
          <div><span class="badge badge-${mode}">${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode</span> <span class="badge badge-yr">⏱️ ${duration}h</span></div>
        </div>
      </div>
      <div style="background:var(--input-bg);border-radius:12px;padding:16px;margin-bottom:16px">
        <h4 style="font-size:13px;font-weight:700;margin-bottom:10px;color:var(--primary)">📋 Topics Covered</h4>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${(topics && topics.length > 0 ? topics : ['Lab Introduction', 'Practical Exercises', 'Assessment']).map(t => `<span style="background:rgba(14,165,233,0.1);color:var(--primary);padding:4px 10px;border-radius:6px;font-size:12px">${t}</span>`).join('')}
        </div>
      </div>
      <div style="background:var(--input-bg);border-radius:12px;padding:16px;margin-bottom:20px">
        <h4 style="font-size:13px;font-weight:700;margin-bottom:10px;color:#10b981">🎯 Skills Gained</h4>
        <div style="font-size:13px;color:var(--text-muted);line-height:1.8">${(typeof skills === 'string' ? skills : (Array.isArray(skills) ? skills.join(' • ') : 'Practical Knowledge'))}</div>
      </div>

      <div style="background:linear-gradient(135deg,rgba(14,165,233,0.08),rgba(99,102,241,0.08));border:1px solid rgba(14,165,233,0.2);border-radius:12px;padding:16px;margin-bottom:20px">
        <h4 style="font-size:13px;font-weight:700;margin-bottom:8px">🏆 Certificate Conditions</h4>
        <div style="font-size:13px;color:var(--text-muted)">✅ Complete the lab<br>✅ Score 70+ to earn a certificate<br>❌ Score below 70 will not earn a certificate</div>
      </div>

      <div style="display:flex;gap:10px">
        <button onclick="simulateLab('${lab.id}','${mode}')" style="flex:1;background:var(--gradient-main);color:#fff;border:none;border-radius:12px;padding:14px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit">
          🚀 Start Lab
        </button>
        <button onclick="document.getElementById('labModal').remove()" style="background:var(--input-bg);border:1px solid var(--border);border-radius:12px;padding:14px 20px;color:var(--text-muted);cursor:pointer;font-family:inherit">
          Later
        </button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function simulateLab(labId, mode) {
  document.getElementById('labModal')?.remove();
  showToast('Lab Running...', 'Lab is running, please wait...', 'info');

  // Simulate lab completion with score
  setTimeout(() => {
    // Score based on mode: easy=85-98, medium=75-92, hard=65-90
    const min = mode === 'easy' ? 85 : mode === 'medium' ? 72 : 62;
    const max = mode === 'easy' ? 100 : mode === 'medium' ? 95 : 92;
    const score = Math.floor(Math.random() * (max - min + 1)) + min;
    completeLab(labId, mode, score);
  }, 2500);
}

// ============== PROGRESS ==============
function renderProgress() {
  const tbody = document.getElementById('labHistoryTable');
  if (!tbody) return;
  const completed = SESSION.completedLabs || [];
  if (completed.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-dim);padding:24px">No labs completed yet. Go to the Labs section and start! 🚀</td></tr>`;
  } else {
    tbody.innerHTML = completed.map((r, i) => `<tr>
      <td>${i + 1}</td>
      <td>${r.labId}</td>
      <td>-</td>
      <td><span class="badge badge-${r.mode}">${r.mode}</span></td>
      <td style="color:${r.score >= 70 ? '#10b981' : '#ef4444'};font-weight:700">${r.score}/100</td>
      <td>~3h</td><td>${r.date}</td>
      <td>${r.score >= 70 ? '<span class="badge badge-done">✓ Earned</span>' : '<span class="badge badge-hard">Not yet</span>'}</td>
    </tr>`).join('');
  }

  // Chart from actual data
  const chartEl = document.getElementById('scoreChart');
  const labelsEl = document.getElementById('chartLabels');
  if (chartEl && completed.length > 0) {
    const recent = completed.slice(-8);
    const maxS = Math.max(...recent.map(r => r.score), 60);
    chartEl.innerHTML = recent.map(r => {
      const col = r.score >= 90 ? '#10b981' : r.score >= 70 ? '#0ea5e9' : '#f59e0b';
      return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px">
        <div style="font-size:10px;color:var(--text-dim)">${r.score}</div>
        <div class="chart-bar" style="height:${(r.score / maxS) * 160}px;background:linear-gradient(180deg,${col},${col}88)"></div>
      </div>`;
    }).join('');
    if (labelsEl) labelsEl.innerHTML = recent.map((_, i) => `<div class="chart-label">L${i + 1}</div>`).join('');
  } else if (chartEl) {
    chartEl.innerHTML = `<div style="flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-dim);font-size:13px">Complete labs to see your score chart 📊</div>`;
  }
}

// ============== RESOURCES ==============
function renderResources() {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;
  const branch = SESSION.branch || 'CSE';
  const resources = [
    { icon: '🎥', title: 'Data Structures – Complete Video Series', type: 'Video · 8 hrs', tag: branch },
    { icon: '📄', title: 'Lab Manual – Semester ' + (SESSION.semester || 1), type: 'PDF Manual · 45 pages', tag: branch },
    { icon: '💻', title: 'Python Programming Starter Kit', type: 'Code + Notes', tag: 'All' },
    { icon: '📄', title: 'DBMS Lab Practical Guide', type: 'PDF · 62 pages', tag: 'CSE' },
    { icon: '🎥', title: 'OOP Design Patterns Explained', type: 'Video · 3 hrs', tag: 'CSE' },
    { icon: '🗃️', title: 'Lab Datasets Collection', type: 'Dataset · 2.4 GB', tag: 'All' },
    { icon: '🔧', title: 'Network Lab Software (Cisco PT)', type: 'Software Tool', tag: 'Networks' },
    { icon: '📄', title: 'Cloud Computing Lab Guide', type: 'PDF · 38 pages', tag: 'Cloud' },
    { icon: '🎥', title: 'Cybersecurity Basics', type: 'Video · 5 hrs', tag: 'Security' },
  ];
  grid.innerHTML = resources.map(r => `
    <div class="lab-card">
      <div class="lab-card-header">
        <div class="lab-card-icon" style="background:rgba(14,165,233,0.1);font-size:24px">${r.icon}</div>
        <span class="badge badge-yr">${r.tag}</span>
      </div>
      <div class="lab-card-body">
        <div class="lab-card-title">${r.title}</div>
        <div class="lab-card-desc" style="color:var(--text-muted);font-size:12px">${r.type}</div>
      </div>
      <div class="lab-card-footer">
        <button class="btn-sm btn-primary-sm" onclick="showToast('Opening','Resource open ho raha hai...','info')">Open</button>
        <button class="btn-sm btn-outline-sm" onclick="showToast('Downloading','Download shuru ho gaya!','success')">⬇</button>
      </div>
    </div>`).join('');
}

// ============== CALENDAR ==============
function renderCalendar() {
  const el = document.getElementById('calendarWidget');
  if (!el) return;
  const now = new Date();
  const month = now.toLocaleString('default', { month: 'long', year: 'numeric' });
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const completedDates = (SESSION.completedLabs || []).map(c => new Date(c.date).getDate());

  let html = `<div class="cal-header"><button class="cal-nav-btn">‹</button><h4>${month}</h4><button class="cal-nav-btn">›</button></div>
  <div class="cal-grid"><div class="cal-days-header">${days.map(d => `<div class="cal-day-label">${d}</div>`).join('')}</div><div class="cal-days">`;
  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const isTod = d === now.getDate();
    const hasLab = completedDates.includes(d);
    html += `<div class="cal-day ${isTod ? 'today' : ''} ${hasLab && !isTod ? 'has-event' : ''}" title="${hasLab ? 'Lab complete!' : ''}">${d}</div>`;
  }
  html += `</div></div>`;
  el.innerHTML = html;

  const dlEl = document.getElementById('deadlinesList');
  if (dlEl) {
    const branch = SESSION.branch || 'CSE';
    const allLabs = NLTSDP?.labs?.[branch]?.year1 || [];
    const pending = allLabs.filter(l => !(SESSION.completedLabs || []).find(c => c.labId === l.id)).slice(0, 3);
    if (pending.length === 0) {
      dlEl.innerHTML = `<div style="color:var(--text-dim);font-size:13px;text-align:center;padding:20px">🎉 No pending deadlines!</div>`;
    } else {
      dlEl.innerHTML = pending.map(l => `<div class="notif-item"><div class="notif-icon" style="background:rgba(245,158,11,0.1)">📅</div><div class="notif-body"><div class="notif-title">${l.name}</div><div class="notif-text">Pending • ${Object.keys(l.modes).join('/')}</div></div><span class="badge badge-pending">Pending</span></div>`).join('');
    }
  }
}

// ============== CERTIFICATES ==============
function renderCertificates() {
  const certCount = document.getElementById('certCountStat');
  const certList = document.getElementById('certList');

  const earned = (SESSION.completedLabs || []).filter(c => c.score >= 70);

  if (certCount) certCount.textContent = earned.length;
  if (!certList) return;

  if (earned.length === 0) {
    certList.innerHTML = `
      <div class="cert-how">
        <h4> 🏆 How to Earn Certificates</h4>
        <div class="cert-step"><div class="cert-step-num">1</div><div class="cert-step-text"><b>Go to Labs section</b> → choose any lab from your branch</div></div>
        <div class="cert-step"><div class="cert-step-num">2</div><div class="cert-step-text"><b>Select difficulty</b> – Easy, Medium, or Hard</div></div>
        <div class="cert-step"><div class="cert-step-num">3</div><div class="cert-step-text"><b>Complete the lab</b> and click "Start Lab" button</div></div>
        <div class="cert-step"><div class="cert-step-num">4</div><div class="cert-step-text"><b>Score 70/100 or higher</b> → Ministry-issued certificate will be automatically generated!</div></div>
        <div class="cert-step"><div class="cert-step-num">5</div><div class="cert-step-text">Download your certificate and share on LinkedIn 🎓</div></div>
      </div>
      <div class="empty-state"><div class="empty-icon">🏆</div><h3>No Certificates Yet</h3><p>Complete your first lab and earn your first certificate!</p><button class="save-btn" onclick="showSection('labs')" style="margin-top:16px">View Labs</button></div>`;
    return;
  }

  certList.innerHTML = `
    <div class="cert-how">
      <h4>🏆 How certificates are earned</h4>
      <div class="cert-step"><div class="cert-step-num">✓</div><div class="cert-step-text">Complete any lab with <b>70+ score</b> → automatic certificate is issued!</div></div>
    </div>` +
    earned.map((c, i) => `
    <div class="cert-card" style="background:linear-gradient(135deg,var(--bg-card2,#1a2235),var(--bg-card));border:1px solid rgba(14,165,233,0.2);border-radius:14px;padding:20px;display:flex;align-items:center;gap:16px;transition:0.3s;margin-bottom:10px">
      <div style="font-size:36px">🏆</div>
      <div style="flex:1">
        <div style="font-size:15px;font-weight:700;margin-bottom:4px">${c.labId}</div>
        <div style="font-size:12px;color:var(--text-muted)">
          <span class="badge badge-${c.mode}">${c.mode} Mode</span> ·
          Score: <b style="color:#10b981">${c.score}/100</b> · ${c.date}
        </div>
        <div style="font-size:11px;color:var(--text-dim);margin-top:4px">
          Cert ID: NLTSDP-${Date.now().toString(36).toUpperCase().slice(-8)}-${i} · Ministry of Education, GoI
        </div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn-sm btn-primary-sm" onclick="showToast('Downloaded','Certificate PDF download ho gaya!','success')">⬇ Download</button>
        <button class="btn-sm btn-outline-sm" onclick="showToast('Copied','Certificate link copy ho gaya!','success')">🔗</button>
      </div>
    </div>`).join('');
}

function downloadCert(id) { showToast('Downloaded', 'Certificate PDF has been downloaded!', 'success'); }

// ============== FORUM ==============
function renderForum() {
  const el = document.getElementById('forumPosts');
  if (!el) return;
  el.innerHTML = [
    { av: 'AS', name: 'Arjun Singh', time: '2h ago', text: 'What is the difference between BFS and Dijkstra algorithm? When should I use each?', likes: 12, replies: 5, lab: 'Data Structures Lab' },
    { av: 'NK', name: 'Neha Kapoor', time: '5h ago', text: 'I am getting a Segfault in my linked list implementation. How do I debug pointers in C?', likes: 8, replies: 3, lab: 'Data Structures Lab' },
    { av: 'VR', name: 'Vikram Rao', time: '1d ago', text: 'Network Lab simulation in Cisco Packet Tracer is confusing. Can someone suggest a good tutorial?', likes: 15, replies: 9, lab: 'Networks Lab' },
  ].map(p => `
    <div class="forum-post" style="background:var(--input-bg);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:12px">
      <div class="forum-post-header" style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
        <div class="forum-avatar" style="width:32px;height:32px;border-radius:8px;background:var(--gradient-main);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff">${p.av}</div>
        <div><div style="font-size:13px;font-weight:700">${p.name}</div><div style="font-size:11px;color:var(--text-dim)">${p.lab}</div></div>
        <div style="margin-left:auto;font-size:11px;color:var(--text-dim)">${p.time}</div>
      </div>
      <div style="font-size:13px;color:var(--text-muted);line-height:1.7">${p.text}</div>
      <div style="display:flex;gap:12px;margin-top:10px">
        <button class="forum-action" style="background:none;border:none;color:var(--text-dim);font-size:12px;cursor:pointer" onclick="this.querySelector('span').textContent=parseInt(this.querySelector('span').textContent)+1">👍 <span>${p.likes}</span></button>
        <button class="forum-action" style="background:none;border:none;color:var(--text-dim);font-size:12px;cursor:pointer">💬 ${p.replies}</button>
      </div>
    </div>`).join('');

  const tc = document.getElementById('topContributors');
  if (tc) tc.innerHTML = [{ av: 'RK', name: 'Dr. Rajesh Kumar', role: 'Faculty', pts: 245 }, { av: 'AS', name: 'Arjun Singh', role: 'Student', pts: 187 }]
    .map(c => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
      <div style="width:32px;height:32px;border-radius:8px;background:var(--gradient-main);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff">${c.av}</div>
      <div style="flex:1"><div style="font-size:13px;font-weight:700">${c.name}</div><div style="font-size:11px;color:var(--text-muted)">${c.role}</div></div>
      <div style="font-size:13px;font-weight:700;color:var(--primary)">${c.pts} pts</div>
    </div>`).join('');
}

function postForumQuestion() {
  const t = document.getElementById('forumTitle')?.value.trim();
  const b = document.getElementById('forumBody')?.value.trim();
  if (!t || !b) { showToast('Error', 'Please enter title and question!', 'error'); return; }
  showToast('Posted!', 'Your question has been posted to the forum!', 'success');
  if (document.getElementById('forumTitle')) document.getElementById('forumTitle').value = '';
  if (document.getElementById('forumBody')) document.getElementById('forumBody').value = '';
}

// ============== NOTIFICATIONS ==============
function renderNotifications() {
  const el = document.getElementById('notifList');
  if (!el) return;
  const base = [
    { title: 'Welcome to the Portal 🎉', text: 'Set up your profile and start your first lab!', time: 'Just now', type: 'success', unread: true },
    { title: 'Labs Explorer', text: '200+ virtual labs are available for your branch.', time: '1 min ago', type: 'info', unread: true },
  ];
  const completed = (SESSION.completedLabs || []).slice(-3).map(c => ({
    title: 'Lab Complete ✅', text: `${c.labId} – Score: ${c.score}/100`, time: c.date, type: 'success', unread: false
  }));
  const all = [...base, ...completed];
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  el.innerHTML = all.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <div class="notif-icon" style="background:rgba(14,165,233,0.1)">${icons[n.type] || '🔔'}</div>
      <div class="notif-body">
        <div class="notif-title">${n.title}${n.unread ? ' <span class="badge badge-yr">New</span>' : ''}</div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>`).join('');
}

function markAllRead() {
  document.querySelectorAll('.notif-item.unread').forEach(el => el.classList.remove('unread'));
  showToast('Done', 'All notifications marked as read!', 'success');
}

// ============== NOTEBOOK ==============
function nbFormat(type) {
  const ta = document.getElementById('notebookEditor');
  const pos = ta.selectionStart;
  const templates = { bold: '**text**', italic: '_text_', h2: '## Heading\n', list: '• Item\n', code: '```\ncode here\n```\n', obs: '\n🔬 Observation: ', result: '\n📊 Result: ' };
  const ins = templates[type] || '';
  ta.value = ta.value.substring(0, pos) + ins + ta.value.substring(pos);
  ta.focus();
}
function clearNotebook() { document.getElementById('notebookEditor').value = ''; document.getElementById('nbTitle').value = ''; }
function saveEntry() {
  const title = document.getElementById('nbTitle')?.value.trim();
  const body = document.getElementById('notebookEditor')?.value.trim();
  if (!title || !body) { showToast('Error', 'Please enter title and content!', 'error'); return; }
  const notebooks = SESSION.notebooks || [];
  notebooks.push({ title, body, date: new Date().toLocaleDateString() });
  saveSession({ notebooks });
  showToast('Saved!', 'Notebook entry has been saved!', 'success');
  clearNotebook();
}

// ============== SETTINGS ==============
function initSettings() {
  const s = getSession();
  // Pre-fill profile form
  setFormVal('setName', s.name || '');
  setFormVal('setEmail', s.email || '');
  setFormVal('setPhone', s.phone || '');
  setFormVal('setBranch', s.branch || '');
  setFormVal('setYear', s.year || '1');
  setFormVal('setSemester', s.semester || '');
  setFormVal('setInstitute', s.institute || '');
  setFormVal('setBio', s.bio || '');
  setFormVal('setDesig', s.designation || '');

  // Avatar
  const av = document.getElementById('settingsAvatar');
  if (av) av.textContent = s.avatar || 'GU';

  // Profile email label
  const emailLabel = document.getElementById('settingsEmailLabel');
  if (emailLabel) emailLabel.textContent = s.email || '';

  // Theme cards
  const saved = localStorage.getItem('nltsdp_theme') || 'dark';
  applyTheme(saved);

  // Show settings nav first panel
  showSettingsPanel('profile');
}

function setFormVal(id, val) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.tagName === 'SELECT') el.value = val;
  else el.value = val;
}

function showSettingsPanel(panel) {
  document.querySelectorAll('.settings-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.settings-nav-item').forEach(n => n.classList.remove('active'));
  const p = document.getElementById('sp-' + panel);
  if (p) p.classList.add('active');
  document.querySelectorAll(`.settings-nav-item[data-panel="${panel}"]`).forEach(n => n.classList.add('active'));
}

function saveProfile() {
  const name = document.getElementById('setName')?.value.trim() || SESSION.name;
  const phone = document.getElementById('setPhone')?.value.trim() || SESSION.phone;
  const branch = document.getElementById('setBranch')?.value || SESSION.branch;
  const year = parseInt(document.getElementById('setYear')?.value) || SESSION.year || 1;
  const semester = parseInt(document.getElementById('setSemester')?.value) || SESSION.semester;
  const institute = document.getElementById('setInstitute')?.value.trim() || SESSION.institute;
  const bio = document.getElementById('setBio')?.value.trim() || '';
  const designation = document.getElementById('setDesig')?.value.trim() || SESSION.designation;

  function getInitials(nm) {
    const parts = (nm || 'U').trim().split(' ').filter(Boolean);
    return parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : (nm || 'U').slice(0, 2).toUpperCase();
  }

  saveSession({ name, phone, branch, year, semester: parseInt(semester) || 1, institute, bio, designation, avatar: getInitials(name) });
  // Update SESSION object in memory
  Object.assign(SESSION, { name, phone, branch, year, semester: parseInt(semester) || 1, institute, bio, designation, avatar: getInitials(name) });
  // Update all UI elements
  applyUserSession();
  // Refresh labs with new branch and year
  currentYear = year;
  renderLabs(year, currentDiff);
  showToast('Profile Updated ✅', 'Your profile has been saved!', 'success');
}

function changePassword() {
  const cur = document.getElementById('curPassword')?.value;
  const nw = document.getElementById('newPassword')?.value;
  const conf = document.getElementById('confPassword')?.value;
  if (!cur) { showToast('Error', 'Please enter current password', 'error'); return; }
  if (nw.length < 6) { showToast('Error', 'New password must be at least 6 characters', 'error'); return; }
  if (nw !== conf) { showToast('Error', 'Passwords do not match', 'error'); return; }
  saveSession({ passwordHint: nw });
  showToast('Password Changed ✅', 'Your password has been updated!', 'success');
  if (document.getElementById('curPassword')) document.getElementById('curPassword').value = '';
  if (document.getElementById('newPassword')) document.getElementById('newPassword').value = '';
  if (document.getElementById('confPassword')) document.getElementById('confPassword').value = '';
}

function selectTheme(theme) {
  applyTheme(theme);
  saveSession({ theme });
  showToast('Theme Changed', 'Your theme has been updated!', 'success');
}

function checkPasswordStrength(val) {
  const bar = document.getElementById('strengthFill');
  const lbl = document.getElementById('strengthLabel');
  if (!bar || !lbl) return;
  const score = [/.{6,}/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter(r => r.test(val)).length;
  const colors = ['#ef4444', '#f59e0b', '#0ea5e9', '#10b981'];
  const labels = ['Very Weak', 'Weak', 'Medium', 'Strong'];
  bar.style.width = (score * 25) + '%';
  bar.style.background = colors[score - 1] || '#ef4444';
  lbl.textContent = val.length > 0 ? labels[score - 1] || 'Very Weak' : '';
  lbl.style.color = colors[score - 1] || '#ef4444';
}

function logoutUser() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = '../index.html';
  }
}

function deleteAccount() {
  if (confirm('Are you sure? This action cannot be undone.\n\nAll your data will be permanently deleted!')) {
    localStorage.removeItem('nltsdp_user');
    window.location.href = '../index.html';
  }
}

// ============== INIT ==============
document.addEventListener('DOMContentLoaded', () => {
  applyUserSession();
  renderRecentActivity();
  renderUpcomingLabs();
  renderAnnouncements();
  renderNotifications();
});
