// Shared sidebar + topbar for all dashboard pages
function renderSidebar(activePage) {
  const nav = [
    {section:'Overview'},
    {id:'index',label:'Dashboard',icon:'📊',href:'index.html'},
    {id:'analytics',label:'Analytics',icon:'📈',href:'analytics.html'},
    {id:'notifications',label:'Notifications',icon:'🔔',href:'notifications.html',badge:'3'},
    {section:'My Listings'},
    {id:'add-listing',label:'Add New Listing',icon:'➕',href:'add-listing.html'},
    {id:'properties',label:'My Properties',icon:'🏠',href:'properties.html'},
    {id:'saved',label:'Saved Listings',icon:'❤️',href:'saved.html'},
    {id:'documents',label:'Documents',icon:'📁',href:'documents.html'},
    {section:'Activity'},
    {id:'messages',label:'Messages',icon:'💬',href:'messages.html',badge:'5'},
    {id:'inspections',label:'Inspections',icon:'📅',href:'inspections.html'},
    {section:'Billing'},
    {id:'subscription',label:'Subscription Plan',icon:'⭐',href:'subscription.html'},
    {id:'payment',label:'Payment Info',icon:'💳',href:'payment.html'},
    {id:'invoices',label:'Invoices',icon:'🧾',href:'invoices.html'},
    {section:'Account'},
    {id:'account',label:'My Account',icon:'👤',href:'account.html'},
    {id:'settings',label:'Settings',icon:'⚙️',href:'settings.html'},
  ];

  let html = `<aside class="sidebar">
    <div class="sb-brand"><div class="brand-icon">C</div><div class="brand-name">Company Name<span>Property Platform</span></div></div>
    <div class="sb-user"><div class="user-ava">AO</div><div class="user-meta"><div class="user-name">Adewale Okonkwo</div><div class="user-role">Property Owner · Abuja</div></div><div class="user-chevron">›</div></div>
    <div class="sb-plan-tag"><div class="pt-dot"></div><div class="pt-info"><div class="pt-label">Monthly Plan</div><div class="pt-sub">12 days remaining</div></div><a href="subscription.html" class="pt-upgrade">Upgrade ↗</a></div>
    <nav class="sb-nav">`;

  nav.forEach(item => {
    if (item.section) {
      html += `<div class="nav-section-label">${item.section}</div>`;
    } else {
      const isActive = activePage === item.id ? ' active' : '';
      const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
      html += `<a href="${item.href}" class="nav-item${isActive}"><span class="ni">${item.icon}</span> ${item.label} ${badge}</a>`;
    }
  });

  html += `</nav><div class="sb-footer"><a href="../index.html" class="signout-btn"><span class="ni">🚪</span> Sign Out</a></div></aside>`;
  html += `<div class="sidebar-overlay" onclick="toggleSidebar()"></div>`;
  return html;
}

function renderTopbar(title, activePage) {
  return `<div class="topbar">
    <button class="menu-toggle" onclick="toggleSidebar()">☰</button>
    <div class="topbar-title">${title}</div>
    <div class="topbar-search"><span style="color:var(--text3);font-size:14px">🔍</span><input type="text" placeholder="Search properties, messages..."></div>
    <div class="topbar-actions">
      <button class="icon-btn" onclick="location.href='notifications.html'">🔔<span class="notif-dot"></span></button>
      <button class="icon-btn" onclick="location.href='messages.html'">💬</button>
      <a href="add-listing.html" class="btn-primary">＋ Add Listing</a>
    </div>
  </div>`;
}

// Sidebar toggle for mobile
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (sidebar) sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('show');
}

// Filter chips toggle
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', function() {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
    });
  });
  document.querySelectorAll('.sn-item').forEach(item => {
    item.addEventListener('click', function() {
      document.querySelectorAll('.sn-item').forEach(i => i.classList.remove('active'));
      this.classList.add('active');
    });
  });
  // Close sidebar on nav click (mobile)
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
      if (window.innerWidth <= 900) toggleSidebar();
    });
  });
});
