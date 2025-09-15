const burger = document.querySelector('.hamburger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = nav.style.display === 'block';
    nav.style.display = open ? 'none' : 'block';
    burger.setAttribute('aria-expanded', (!open).toString());
  });
}

const createForm = document.getElementById('createForm');
if (createForm) {
  createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(createForm).entries());
    // TODO: Replace with your n8n webhook
    const N8N_WEBHOOK = 'https://YOUR-N8N-DOMAIN/webhook/sn/li-intake';
    try {
      const res = await fetch(N8N_WEBHOOK, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
      alert(res.ok ? 'Done! We’ve emailed your drafts and saved them to your dashboard.' : 'There was an issue. Please try again.');
    } catch (err) {
      alert('Network error. Please check your connection.');
    }
  });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks! We’ll get back to you shortly.');
    contactForm.reset();
  });
}
