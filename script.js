const animEl = document.querySelectorAll('.card, .about, .contact, .team-card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 150);
        }
    });
}, { threshold: 0.1 });
animEl.forEach(el => observer.observe(el));

function addRipple(e) {
    const btn = e.currentTarget;
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const size = Math.max(btn.offsetWidth, btn.offsetHeight);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - btn.getBoundingClientRect().left - size/2) + 'px';
    ripple.style.top = (e.clientY - btn.getBoundingClientRect().top - size/2) + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}

const popups = {
    welcome: { icon: '🎉', title: 'Welcome!', msg: 'Thanks for joining Fab Cookies!' },
    getstarted: { icon: '🚀', title: 'Get Started!', msg: 'We are happy to bake something great for you!' },
    design: { icon: '🎨', title: 'UI Design', msg: 'We create beautiful designs!' },
    web: { icon: '💻', title: 'Web Development', msg: 'Fast websites built for you!' },
    mobile: { icon: '📱', title: 'Mobile App', msg: 'Smooth apps for Android and iOS!' },
    success: { icon: '✅', title: 'Message Sent!', msg: 'We will contact you soon! 🍪' }
};

function showPopup(type) {
    const p = popups[type];
    document.getElementById('popIcon').innerText = p.icon;
    document.getElementById('popTitle').innerText = p.title;
    document.getElementById('popMsg').innerText = p.msg;
    document.getElementById('popup').classList.add('show');
}

function closePopup() {
    document.getElementById('popup').classList.remove('show');
}

function validateForm() {
    let valid = true;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();

    document.getElementById('nameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('msgError').innerText = '';
    document.getElementById('name').classList.remove('error');
    document.getElementById('email').classList.remove('error');
    document.getElementById('message').classList.remove('error');

    if (!name) {
        document.getElementById('nameError').innerText = '⚠️ Name enter pannunga!';
        document.getElementById('name').classList.add('error');
        valid = false;
    }
    if (!email || !email.includes('@')) {
        document.getElementById('emailError').innerText = '⚠️ Valid email enter pannunga!';
        document.getElementById('email').classList.add('error');
        valid = false;
    }
    if (!msg) {
        document.getElementById('msgError').innerText = '⚠️ Message type pannunga!';
        document.getElementById('message').classList.add('error');
        valid = false;
    }
    if (valid) {
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
        showPopup('success');
    }
}

function searchEnter(e) {
    if (e.key === 'Enter') {
        alert('Searching for: ' + e.target.value);
    }
}