// RJ UI — NUI Application
// Brand: RJ Business Solutions | rjbusinesssolutions.org

window.addEventListener('message', function(e) {
    const d = e.data;
    if (!d || !d.type) return;
    if (d.type === 'notification') showNotification(d.data);
    if (d.type === 'hud:update') updateHUD(d.data);
});

function showNotification({ message, notifType = 'info', duration = 5000 }) {
    const c = document.getElementById('notifications-container');
    const el = document.createElement('div');
    el.className = 'rj-notification ' + notifType;
    el.style.setProperty('--dur', (duration - 300) + 'ms');
    el.textContent = message;
    c.appendChild(el);
    setTimeout(() => el.remove(), duration);
}

function updateHUD({ job, cash, bank }) {
    const hud = document.getElementById('hud');
    if (job  !== undefined) document.getElementById('hud-job').textContent  = '\u{1F4BC} ' + job;
    if (cash !== undefined) document.getElementById('hud-cash').textContent = '\u{1F4B5} ' + fmt(cash);
    if (bank !== undefined) document.getElementById('hud-bank').textContent = '\u{1F3E6} ' + fmt(bank);
    hud.classList.remove('hidden');
}

function fmt(n) {
    return '$' + Number(n).toLocaleString('en-US');
}
