/* =========================================================
   CineUS Premium - Fonctions principales
   ========================================================= */

/* ---------- Helper API Table ---------- */
async function apiGet(table, params=''){
  const res = await fetch(`tables/${table}${params}`);
  if(!res.ok) throw new Error('API error');
  return res.json();
}
async function apiGetOne(table, id){
  const res = await fetch(`tables/${table}/${id}`);
  if(!res.ok) throw new Error('API error');
  return res.json();
}
async function apiCreate(table, data){
  const res = await fetch(`tables/${table}`, {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
  });
  return res.json();
}
async function apiUpdate(table, id, data){
  const res = await fetch(`tables/${table}/${id}`, {
    method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
  });
  return res.json();
}
async function apiDelete(table, id){
  await fetch(`tables/${table}/${id}`, {method:'DELETE'});
}

/* ---------- Session utilisateur (client-side démo) ---------- */
function getCurrentUser(){
  const raw = localStorage.getItem('cineus_user');
  return raw ? JSON.parse(raw) : null;
}
function setCurrentUser(user){
  localStorage.setItem('cineus_user', JSON.stringify(user));
}
function logoutUser(){
  localStorage.removeItem('cineus_user');
  window.location.href = 'index.html';
}
function isPremiumUser(){
  const u = getCurrentUser();
  return !!(u && u.is_premium);
}

/* ---------- Hash simple (SHA-256 via WebCrypto) ---------- */
async function sha256(text){
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

/* ---------- Layout : Topbar + Navbar + Footer ---------- */
function renderTopbar(){
  return `
  <div class="topbar">
    <span data-i18n="topbar_msg">🎬 Nouveau : avant-premières exclusives 48h avant tout le monde avec l'offre Premium.</span>
    &nbsp;<a href="premium.html" data-i18n="topbar_cta">Découvrir</a>
  </div>`;
}

function renderNavbar(active=''){
  const user = getCurrentUser();
  const initials = user ? (user.name||'U').split(' ').map(s=>s[0]).join('').substring(0,2).toUpperCase() : '';
  const authBlock = user ? `
    <a href="profile.html" class="avatar-badge" title="${user.name}">${initials}</a>
  ` : `
    <a href="login.html" class="btn btn-outline btn-sm" data-i18n="nav_login">Se connecter</a>
    <a href="signup.html" class="btn btn-primary btn-sm" data-i18n="nav_signup">Inscription</a>
  `;
  return `
  <nav class="navbar">
    <div class="container nav-inner">
      <a href="index.html" class="brand"><span>Cine<span class="accent">US</span></span><small>PREMIUM</small></a>
      <div class="nav-links">
        <a href="index.html" data-i18n="nav_home" class="${active==='home'?'active':''}">Accueil</a>
        <a href="catalog.html" data-i18n="nav_catalog" class="${active==='catalog'?'active':''}">Catalogue</a>
        <a href="premium.html" data-i18n="nav_premium" class="${active==='premium'?'active':''}">Premium</a>
        <a href="community.html" data-i18n="nav_community" class="${active==='community'?'active':''}">Communauté</a>
        <a href="quiz.html" data-i18n="nav_quiz" class="${active==='quiz'?'active':''}">Quiz</a>
        <a href="contact.html" data-i18n="nav_contact" class="${active==='contact'?'active':''}">Contact</a>
      </div>
      <form class="nav-search" onsubmit="event.preventDefault(); window.location.href='catalog.html?q='+encodeURIComponent(this.q.value);">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input name="q" type="text" data-i18n-ph="nav_search_ph" placeholder="Rechercher un film, une série...">
      </form>
      <div class="nav-actions">
        <div class="lang-switch">
          <button data-lang="fr" onclick="setLang('fr')">FR</button>
          <button data-lang="en" onclick="setLang('en')">EN</button>
        </div>
        ${authBlock}
        <button class="burger" onclick="document.getElementById('mobileMenu').classList.toggle('open')"><i class="fa-solid fa-bars"></i></button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <a href="index.html" data-i18n="nav_home">Accueil</a>
      <a href="catalog.html" data-i18n="nav_catalog">Catalogue</a>
      <a href="premium.html" data-i18n="nav_premium">Premium</a>
      <a href="community.html" data-i18n="nav_community">Communauté</a>
      <a href="quiz.html" data-i18n="nav_quiz">Quiz</a>
      <a href="contact.html" data-i18n="nav_contact">Contact</a>
      ${user ? `<a href="profile.html" data-i18n="nav_profile">Mon compte</a>` : `<a href="login.html" data-i18n="nav_login">Se connecter</a><a href="signup.html" data-i18n="nav_signup">Inscription</a>`}
    </div>
  </nav>`;
}

function renderFooter(){
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="brand"><span>Cine<span class="accent">US</span></span></a>
          <p style="margin-top:14px;max-width:320px;" data-i18n="footer_about">Votre référence n°1 pour l'actualité des films et séries américaines.</p>
          <div class="footer-social">
            <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#"><i class="fa-brands fa-instagram"></i></a>
            <a href="#"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>
        <div>
          <h4 data-i18n="footer_nav">Navigation</h4>
          <ul>
            <li><a href="catalog.html" data-i18n="nav_catalog">Catalogue</a></li>
            <li><a href="premium.html" data-i18n="nav_premium">Premium</a></li>
            <li><a href="community.html" data-i18n="nav_community">Communauté</a></li>
            <li><a href="quiz.html" data-i18n="nav_quiz">Quiz</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer_legal">Légal</h4>
          <ul>
            <li><a href="mentions-legales.html" data-i18n="footer_mentions">Mentions légales</a></li>
            <li><a href="confidentialite.html" data-i18n="footer_privacy">Confidentialité</a></li>
            <li><a href="cgv.html" data-i18n="footer_cgv">CGV / Abonnements</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer_contact">Contact</h4>
          <div class="footer-contact">
            <span><i class="fa-solid fa-phone text-gold"></i> +237 692 030 989</span>
            <span><i class="fa-solid fa-envelope text-gold"></i> ikenghengadavid@gmail.com</span>
            <span><i class="fa-solid fa-location-dot text-gold"></i> Cameroun</span>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 CineUS Premium — <span data-i18n="footer_rights">Tous droits réservés.</span></p>
        <p style="margin-top:6px;font-size:.76rem;max-width:800px;margin-left:auto;margin-right:auto;" data-i18n="footer_disclaimer">CineUS Premium est un site d'actualité et d'orientation vers les plateformes légales de streaming.</p>
      </div>
    </div>
  </footer>`;
}

function mountLayout(active){
  const topEl = document.getElementById('topbar-mount');
  const navEl = document.getElementById('navbar-mount');
  const footEl = document.getElementById('footer-mount');
  if(topEl) topEl.innerHTML = renderTopbar();
  if(navEl) navEl.innerHTML = renderNavbar(active);
  if(footEl) footEl.innerHTML = renderFooter();
  applyTranslations();
}

/* ---------- Utilitaires ---------- */
function formatDate(dateStr, lang){
  const d = new Date(dateStr);
  const locale = lang === 'en' ? 'en-US' : 'fr-FR';
  return d.toLocaleDateString(locale, {year:'numeric', month:'long', day:'numeric'});
}
function starsHtml(rating){
  const full = Math.round(rating/2*5)/5; // rating out of 5 already in our data
  const stars = Math.round(rating);
  let html='';
  for(let i=0;i<5;i++){ html += i < Math.round(rating) ? '★' : '☆'; }
  return html;
}
function toast(msg, type='success'){
  let box = document.getElementById('toast-box');
  if(!box){
    box = document.createElement('div');
    box.id = 'toast-box';
    box.style.position='fixed';box.style.bottom='24px';box.style.right='24px';box.style.zIndex='9999';
    document.body.appendChild(box);
  }
  const el = document.createElement('div');
  el.style.background = type==='success' ? '#1f9d55' : '#e5484d';
  el.style.color = '#fff';el.style.padding='14px 20px';el.style.borderRadius='10px';
  el.style.marginTop='10px';el.style.boxShadow='0 8px 20px rgba(0,0,0,.3)';el.style.fontSize='.9rem';el.style.fontWeight='600';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(()=>el.remove(), 3500);
}
