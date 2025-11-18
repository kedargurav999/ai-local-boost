
// js/main.js
// Init function and small interactions for AI Local Boost
function initSite(config){
  document.getElementById('bizName').innerText = config.name || 'AI Local Boost';
  document.getElementById('heroText').innerText = config.hero || 'Premium AI Branding, Content & Automation for Cafes & Restaurants';
  const wa = config.whatsapp || '';
  const waBtn = document.getElementById('whatsappBtn');
  const waLink = document.getElementById('waLink');
  if(wa && waBtn){
    const url = 'https://wa.me/' + wa.replace(/[^0-9]/g,'');
    waBtn.href = url;
    waLink.href = url;
    waLink.innerText = '+' + wa;
  }
  // theme toggle from localStorage
  if(localStorage.getItem('ai_theme') === 'dark') document.body.classList.add('dark');
}

// Simple contact form handler (client-side demo)
// Replace this with Formspree or server endpoint
function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const msg = document.getElementById('message').value.trim();
  const status = document.getElementById('formStatus');
  status.style.display = 'block';
  status.innerText = 'Sending... (demo)';
  // simulate
  setTimeout(()=> {
    status.innerText = 'Thank you ' + name + '! We will contact on ' + phone + '. (This is a demo handle)';
    e.target.reset();
  }, 900);
  return false;
}

function prefillDemo(){
  document.getElementById('name').value = 'Rahul Sharma';
  document.getElementById('phone').value = '+919876543210';
  document.getElementById('message').value = 'Hi, I want the Standard package for my cafe. Please call.';
}

// Auto-init with default config (owner can call initSite with custom config)
initSite({name:'AI Local Boost', hero:'Premium AI Branding, Content & Automation for Cafes & Restaurants', whatsapp:'+91-XXXXXXXXXX'});
