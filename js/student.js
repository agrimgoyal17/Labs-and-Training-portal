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

  grid.innerHTML = labs.map(lab => {
    const isDone = completed.includes(lab.id);
    const modes = Object.keys(lab.modes);
    const colors = { '💻': '#0ea5e9', '🌐': '#10b981', '🗄️': '#f59e0b', '🌲': '#6366f1', '⚙️': '#ec4899', '📡': '#06b6d4', '🗃️': '#f97316', '🚀': '#14b8a6', '🧪': '#8b5cf6', '☁️': '#0ea5e9', '🤖': '#6366f1', '🔒': '#ef4444', '🫀': '#ec4899', '✈️': '#0ea5e9', '🚗': '#f59e0b', '🧬': '#10b981', '💊': '#6366f1' };
    const bg = colors[lab.icon] || '#0ea5e9';
    const modePills = modes.map(m => `<span class="badge badge-${m}" style="cursor:pointer" onclick="showLabDetail('${lab.id}','${m}')">${m.charAt(0).toUpperCase() + m.slice(1)}</span>`).join(' ');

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
          <div class="lab-meta-item">⏱️ ${Object.values(lab.modes).map(m => m.duration + 'h').join('/')}</div>
        </div>
        <div style="margin-top:10px">${modePills}</div>
      </div>
      <div class="lab-card-footer">
        <button class="btn-sm btn-primary-sm" onclick="showLabDetail('${lab.id}','medium')">${isDone ? '↩ Review' : '▶ Start Lab'}</button>
        <button class="btn-sm btn-outline-sm" onclick="showToast('Materials','Lab materials will be available soon','info')">📁 Notes</button>
      </div>
    </div>`;
  }).join('') || `<div class="empty-state"><div class="empty-icon">🔬</div><h3>${branch} Sem ${year} labs loading...</h3><p>Data will appear shortly.</p></div>`;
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

  const modeData = lab.modes[mode] || lab.modes.easy || {};
  // Show a simulation modal
  showLabModal(lab, mode, modeData);
}

function showLabModal(lab, mode, modeData) {
  let existing = document.getElementById('labModal');
  if (existing) existing.remove();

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
          <div><span class="badge badge-${mode}">${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode</span> <span class="badge badge-yr">⏱️ ${modeData.duration || 3}h</span></div>
        </div>
      </div>
      <div style="background:var(--input-bg);border-radius:12px;padding:16px;margin-bottom:16px">
        <h4 style="font-size:13px;font-weight:700;margin-bottom:10px;color:var(--primary)">📋 Topics Covered</h4>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${(modeData.topics || ['Lab Introduction', 'Practical Exercises', 'Assessment']).map(t => `<span style="background:rgba(14,165,233,0.1);color:var(--primary);padding:4px 10px;border-radius:6px;font-size:12px">${t}</span>`).join('')}
        </div>
      </div>
      <div style="background:var(--input-bg);border-radius:12px;padding:16px;margin-bottom:20px">
        <h4 style="font-size:13px;font-weight:700;margin-bottom:10px;color:#10b981">🎯 Skills Gained</h4>
        <div style="font-size:13px;color:var(--text-muted);line-height:1.8">${(modeData.skills || ['Practical Knowledge', 'Problem Solving', 'Lab Technique']).join(' • ')}</div>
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
