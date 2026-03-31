// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.querySelectorAll('.project-card, .skill-group, .about-content').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in-visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Typing effect for hero (optional enhancement)
const addTypingEffect = () => {
    const heroTitle = document.querySelector('.hero h1 .highlight');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '2px solid var(--primary-blue)';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        } else {
            heroTitle.style.borderRight = 'none';
        }
    };
    
    // Start typing after a delay
    setTimeout(typeWriter, 500);
};

// Uncomment to enable typing effect
// addTypingEffect();

// Project card hover effect enhancement
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.querySelector('.project-preview').style.transform = 'scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.querySelector('.project-preview').style.transform = 'scale(1)';
    });
});

// Add transition for project preview
document.querySelectorAll('.project-preview').forEach(preview => {
    preview.style.transition = 'transform 0.3s ease';
});

// Console easter egg
console.log('%c👋 Hi there, curious developer!', 'font-size: 24px; font-weight: bold;');
console.log('%cLooking for the code? Feel free to explore!', 'font-size: 14px; color: #6b7280;');

// Password Modal Functionality
const passwordModal = document.getElementById('passwordModal');
const modalClose = document.getElementById('modalClose');
const modalDescription = document.getElementById('modalDescription');
const passwordInput = document.getElementById('passwordInput');
const submitPassword = document.getElementById('submitPassword');
const projectViewBtns = document.querySelectorAll('.project-view-btn');

let currentProjectData = {
    password: '',
    link: ''
};

// Open modal when clicking "View more" buttons
projectViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const projectName = btn.getAttribute('data-project');
        const password = btn.getAttribute('data-password');
        const link = btn.getAttribute('data-link');
        
        currentProjectData.password = password;
        currentProjectData.link = link;
        
        modalDescription.textContent = `"${projectName}" is password protected. Enter the password to view the full case study.`;
        passwordInput.value = '';
        passwordInput.classList.remove('error');
        
        passwordModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus on input after animation
        setTimeout(() => {
            passwordInput.focus();
        }, 300);
    });
});

// Close modal
function closeModal() {
    passwordModal.classList.remove('active');
    document.body.style.overflow = '';
    passwordInput.value = '';
    passwordInput.classList.remove('error');
}

modalClose.addEventListener('click', closeModal);

// Close on overlay click
passwordModal.addEventListener('click', (e) => {
    if (e.target === passwordModal) {
        closeModal();
    }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && passwordModal.classList.contains('active')) {
        closeModal();
    }
});

// Submit password
function handlePasswordSubmit() {
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === currentProjectData.password) {
        // Correct password - redirect to Figma
        window.open(currentProjectData.link, '_blank');
        closeModal();
    } else {
        // Wrong password - show error
        passwordInput.classList.add('error');
        passwordInput.value = '';
        passwordInput.placeholder = 'Incorrect password, try again';
        
        setTimeout(() => {
            passwordInput.classList.remove('error');
            passwordInput.placeholder = 'Enter password';
        }, 2000);
    }
}

submitPassword.addEventListener('click', handlePasswordSubmit);

// Submit on Enter key
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handlePasswordSubmit();
    }
});
