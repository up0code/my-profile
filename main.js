// Extracted JavaScript from original HTML
// This file expects to be loaded with `defer` so DOM is available.

// ========================
// NOTIFICATION SYSTEM
// ========================
const notification = document.getElementById('notification');
const notificationTitle = document.getElementById('notificationTitle');
const notificationMessage = document.getElementById('notificationMessage');
const notificationClose = document.getElementById('notificationClose');

function showNotification(title, message, type = 'success') {
    if (!notification) return;
    notificationTitle.textContent = title;
    notificationMessage.textContent = message;
    
    notification.classList.remove('success', 'error', 'warning', 'info');
    
    if (type === 'error') {
        notification.classList.add('error');
        notificationTitle.innerHTML = '<i class="fas fa-exclamation-circle"></i> ' + title;
    } else if (type === 'warning') {
        notification.classList.add('warning');
        notificationTitle.innerHTML = '<i class="fas fa-exclamation-triangle"></i> ' + title;
    } else if (type === 'info') {
        notification.classList.add('info');
        notificationTitle.innerHTML = '<i class="fas fa-info-circle"></i> ' + title;
    } else {
        notification.classList.add('success');
        notificationTitle.innerHTML = '<i class="fas fa-check-circle"></i> ' + title;
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        hideNotification();
    }, 5000);
}

function hideNotification() {
    if (!notification) return;
    notification.classList.remove('show');
}

if (notificationClose) notificationClose.addEventListener('click', hideNotification);

// ========================
// MOBILE MENU
// ========================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    const isActive = mobileMenu.classList.contains('active');
    
    if (isActive) {
        mobileMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = 'auto';
    } else {
        mobileMenu.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        document.body.style.overflow = 'hidden';
    }
}

function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.body.style.overflow = 'auto';
}

if (menuToggle) {
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMobileMenu();
    });
}

document.addEventListener('click', function(e) {
    if (mobileMenu && mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(e.target) && 
        !(menuToggle && menuToggle.contains(e.target))) {
        closeMobileMenu();
    }
});

if (mobileMenu) {
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    closeMobileMenu();
                    
                    setTimeout(() => {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }, 300);
                }
            }
        });
    });
}

// ========================
// SMOOTH SCROLLING
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            closeMobileMenu();
            window.scrollTo({ top: targetElement.offsetTop - 80, behavior: 'smooth' });
            document.querySelectorAll('.nav-links a, .mobile-links a').forEach(link => {
                link.classList.remove('active');
                if(link.getAttribute('href') === targetId) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ========================
// DOWNLOAD CV
// ========================
const downloadBtn = document.getElementById('downloadCV');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const cvContent = `MAGDI SALIH - FULL STACK DEVELOPER PORTFOLIO

CONTACT INFORMATION:
Email: magdi.salih@example.com
Phone: +250 123 456 789
Location: Mahama, Rwanda
Portfolio: magdisalih.com

PROFESSIONAL SUMMARY:
Passionate Full Stack Developer with expertise in modern web technologies.
Currently studying at Alight Coding School. Specialized in creating
responsive, user-friendly websites and applications.

EDUCATION:
- Alight Coding School, Full Stack Web Development (2023-Present)
- Google UX Design Certificate (2023)

TECHNICAL SKILLS:
Frontend: HTML5, CSS3, JavaScript, React.js
Backend: Node.js, Express.js, MongoDB, REST API
Design: UI/UX Design, Figma, Responsive Design
Tools: Git, GitHub, VS Code

LANGUAGES:
- Kinyarwanda (Native)
- English (Fluent)
- French (Intermediate)
- Swahili (Intermediate)

EXPERIENCE:
- Freelance Web Developer (2022-Present)
- Alight Coding School Projects (2023-Present)
- Open Source Contributor (2023-Present)

PROJECTS:
- E-commerce Website with React & Node.js
- Analytics Dashboard with Real-time Data
- Fitness Mobile App with React Native
- Social Media Platform
- Task Manager Application
- Travel Booking System

SERVICES:
- Web Development ($500+)
- UI/UX Design ($300+)
- Responsive Design ($200+)
- Web Optimization ($150+)

AVAILABLE FOR:
- Freelance Projects
- Full-time Opportunities
- Consultation
- Collaboration`;

        const blob = new Blob([cvContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Magdi_Salih_CV.txt';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); window.URL.revokeObjectURL(url); }, 100);
        showNotification('CV Downloaded', 'Your CV has been downloaded successfully!', 'success');
    });
}

// ========================
// CONTACT FORM
// ========================
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value.trim();
        const submitBtn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const btnLoading = document.getElementById('btnLoading');
        const contactSuccessMessage = document.getElementById('contactSuccessMessage');
        const contactErrorMessage = document.getElementById('contactErrorMessage');
        contactSuccessMessage.style.display = 'none';
        contactErrorMessage.style.display = 'none';
        if (!name || !email || !message) {
            contactErrorMessage.style.display = 'block';
            showNotification('Form Error', 'Please fill all required fields', 'error');
            return;
        }
        try {
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
            submitBtn.disabled = true;
            if (typeof firebase !== 'undefined') {
                const firebaseConfig = {
                    apiKey: "AIzaSyDGaz7-RHsv48zykqtmRu9a3rUnf0WF0uA",
                    authDomain: "profile-7c3e4.firebaseapp.com",
                    projectId: "profile-7c3e4",
                    storageBucket: "profile-7c3e4.firebasestorage.app",
                    messagingSenderId: "743197611254",
                    appId: "1:743197611254:web:97e6fa95aaf4a7aa0488d7"
                };
                if (!firebase.apps.length) {
                    firebase.initializeApp(firebaseConfig);
                }
                const db = firebase.firestore();
                await db.collection('contacts').add({
                    name: name,
                    email: email,
                    subject: subject || 'General Inquiry',
                    message: message,
                    createdAt: new Date().toISOString(),
                    read: false
                });
            }
            contactSuccessMessage.style.display = 'block';
            showNotification('Message Sent', 'Thank you! Your message has been sent successfully.', 'success');
            contactForm.reset();
        } catch (error) {
            console.error("Error saving contact message:", error);
            contactErrorMessage.style.display = 'block';
            showNotification('Sending Failed', 'Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }
    });
}

// ========================
// TESTIMONIAL SLIDER
// ========================
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialDots = document.querySelectorAll('.testimonial-dot');
let currentSlide = 0;

function showTestimonialSlide(slideIndex) {
    if (!testimonialTrack) return;
    const slideWidth = testimonialTrack.clientWidth;
    testimonialTrack.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
    testimonialDots.forEach((dot, index) => {
        if (index === slideIndex) { dot.classList.add('active'); } else { dot.classList.remove('active'); }
    });
    currentSlide = slideIndex;
}

testimonialDots.forEach((dot, index) => { dot.addEventListener('click', () => { showTestimonialSlide(index); }); });
setInterval(() => { if (testimonialDots.length) { currentSlide = (currentSlide + 1) % testimonialDots.length; showTestimonialSlide(currentSlide); } }, 5000);

// ========================
// INITIALIZATION
// ========================
window.addEventListener('load', () => {
    const homeLink = document.querySelector('a[href="#home"]');
    if (homeLink) homeLink.classList.add('active');
    setTimeout(() => { showNotification('Welcome!', 'Explore my portfolio and feel free to contact me!', 'info'); }, 1000);
    console.log('Portfolio page fully loaded');
});
