import { createIcons, Wifi, ChevronRight, Menu, Settings, Factory, Zap, Cpu, Check, Cloud, ShieldCheck, Phone, Mail, Send, Linkedin, Twitter, MessageCircle, Globe, Smartphone, Database } from 'lucide';

// Initialize Lucide Icons
createIcons({
  icons: {
    Wifi,
    ChevronRight,
    Menu,
    Settings,
    Factory,
    Zap,
    Cpu,
    Check,
    Cloud,
    ShieldCheck,
    Phone,
    Mail,
    Send,
    Linkedin,
    Twitter,
    MessageCircle,
    Globe,
    Smartphone,
    Database
  }
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('nav-scrolled');
  } else {
    navbar.classList.remove('nav-scrolled');
  }
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  mobileMenu.classList.toggle('block');
});

// Close mobile menu on link click
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('block');
  });
});

// Efficiency Chart Logic
const efficiencyData = [65, 78, 82, 75, 88, 92, 85, 95];
const chartContainer = document.getElementById('efficiency-chart');

if (chartContainer) {
  efficiencyData.forEach((val, idx) => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.style.setProperty('--target-height', `${val}%`);
    bar.style.animationDelay = `${idx * 0.1}s`;
    chartContainer.appendChild(bar);
  });
}

// Contact Form Logic
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';
    
    // Simulate API call
    setTimeout(() => {
      contactForm.innerHTML = `
        <div class="text-center py-12 space-y-6">
          <div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <i data-lucide="send" class="w-10 h-10"></i>
          </div>
          <h3 class="text-3xl font-bold">Message Sent!</h3>
          <p class="text-zinc-500">Thank you for reaching out. Our team will contact you shortly.</p>
          <button onclick="window.location.reload()" class="text-zinc-900 font-bold border-b-2 border-zinc-900">Send another message</button>
        </div>
      `;
      createIcons({ icons: { Send } });
    }, 1500);
  });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const navHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});
