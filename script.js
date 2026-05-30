// ===== STICKY HEADER =====
window.addEventListener('scroll', () => {
    document.getElementById('mainHeader')?.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== FLOATING MUSIC NOTES =====
function createNotes() {
    const container = document.getElementById('heroNotes');
    if (!container) return;
    const notes = ['🎵','🎶','🎸','🎹','🎺','🎻','🥁','🪗'];
    for (let i = 0; i < 18; i++) {
        const n = document.createElement('div');
        n.className = 'note';
        n.textContent = notes[Math.floor(Math.random() * notes.length)];
        n.style.cssText = `
            left:${Math.random()*100}%;
            font-size:${16+Math.random()*22}px;
            animation-duration:${10+Math.random()*18}s;
            animation-delay:${Math.random()*12}s;
            opacity:${0.04+Math.random()*0.08};
        `;
        container.appendChild(n);
    }
}

// ===== SCROLL REVEAL =====
function initReveal() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ===== PRODUCT FILTER =====
function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.product-card[data-cat]').forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.style.display = show ? 'block' : 'none';
        if (show) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'fadeInUp 0.4s ease'; }
    });
}

// ===== CART =====
let cart = [];
function addToCart(name) {
    cart.push(name);
    showNotification(`🛒 تمت إضافة "${name}" إلى السلة!`);
    // pulse effect on button
    event?.target?.classList.add('pulse-once');
    setTimeout(() => event?.target?.classList.remove('pulse-once'), 600);
}

// ===== NOTIFICATION =====
function showNotification(msg) {
    const n = document.getElementById('notification');
    if (!n) return;
    n.textContent = msg;
    n.classList.add('show');
    clearTimeout(n._timer);
    n._timer = setTimeout(() => n.classList.remove('show'), 3200);
}

// ===== CONTACT FORM =====
function submitForm(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.textContent = '⏳ جارٍ الإرسال...';
    btn.disabled = true;
    setTimeout(() => {
        showNotification('✅ تم إرسال رسالتك بنجاح! سنتواصل معك خلال 24 ساعة.');
        e.target.reset();
        btn.textContent = '📤 إرسال الرسالة';
        btn.disabled = false;
    }, 1500);
}

// ===== COUNTDOWN TIMER =====
function startCountdown() {
    const endTime = Date.now() + (2*86400 + 14*3600 + 35*60 + 20) * 1000;
    const saved = localStorage.getItem('mosiqati_countdown');
    const end = saved ? parseInt(saved) : endTime;
    if (!saved) localStorage.setItem('mosiqati_countdown', end);

    setInterval(() => {
        const diff = Math.max(0, end - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const pad = v => String(v).padStart(2,'0');
        ['cd-days','cd-hours','cd-mins','cd-secs'].forEach((id,i) => {
            const el = document.getElementById(id);
            if (el) el.textContent = pad([d,h,m,s][i]);
        });
    }, 1000);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth', block:'start' }); }
    });
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    createNotes();
    initReveal();
    startCountdown();
});
