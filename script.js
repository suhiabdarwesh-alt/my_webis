// Cart
let cart = [];

function addToCart(name) {
    cart.push(name);
    showNotification('✅ تمت إضافة "' + name + '" إلى السلة!');
}

function showNotification(msg) {
    const n = document.getElementById('notification');
    if (!n) return;
    n.textContent = msg;
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 3000);
}

// Product filter
function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.style.opacity = '0.6');
    btn.style.opacity = '1';
    document.querySelectorAll('.product-card[data-cat]').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'block' : 'none';
    });
}

// Contact form
function submitForm(e) {
    e.preventDefault();
    showNotification('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    e.target.reset();
}

// Countdown timer for offers page
function startCountdown() {
    const end = new Date();
    end.setDate(end.getDate() + 2);
    end.setHours(end.getHours() + 14);

    setInterval(() => {
        const diff = end - new Date();
        if (diff <= 0) return;
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val).padStart(2,'0'); };
        set('cd-days', d); set('cd-hours', h); set('cd-mins', m); set('cd-secs', s);
    }, 1000);
}

document.addEventListener('DOMContentLoaded', startCountdown);
