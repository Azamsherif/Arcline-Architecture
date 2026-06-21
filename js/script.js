// ===========================
// Initialize AOS (Animate On Scroll)
// ===========================
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    mirror: false
});

// ===========================
// Track Site Visits
// ===========================
function trackVisit() {
    // Get current visits count
    let visits = parseInt(localStorage.getItem('siteVisits')) || 0;
    
    // Check if user visited today
    const lastVisit = localStorage.getItem('lastVisitDate');
    const today = new Date().toDateString();
    
    // Only increment if it's a new day or first visit
    if (lastVisit !== today) {
        visits++;
        localStorage.setItem('siteVisits', visits);
        localStorage.setItem('lastVisitDate', today);
    }
}

// Track visit on page load
trackVisit();

// ===========================
// Load Projects from Admin Panel
// ===========================
function loadProjectsFromStorage() {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    // Get projects from localStorage
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    
    if (projects.length === 0) return; // Keep default projects if none added

    // Clear existing projects
    projectsGrid.innerHTML = '';

    // Add projects from storage
    projects.forEach((project, index) => {
        const projectCard = `
            <div class="col-lg-4 col-md-6 project-item ${project.category}" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
                <div class="project-card">
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.name}" class="img-fluid">
                        <div class="project-overlay">
                            <button class="btn-view-project" data-bs-toggle="modal" data-bs-target="#projectModal${project.id}">
                                View Details
                            </button>
                        </div>
                    </div>
                    <div class="project-info">
                        <h5 class="project-name">${project.name}</h5>
                        <p class="project-category">${getCategoryName(project.category)}</p>
                    </div>
                </div>
            </div>
        `;
        projectsGrid.innerHTML += projectCard;

        // Create modal for each project
        createProjectModal(project);
    });

    // Reinitialize AOS for new elements
    AOS.refresh();
}

function getCategoryName(category) {
    const names = {
        'residential': 'Residential',
        'commercial': 'Commercial',
        'interior': 'Interior'
    };
    return names[category] || category;
}

function createProjectModal(project) {
    const modalHTML = `
        <div class="modal fade" id="projectModal${project.id}" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${project.name}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <img src="${project.image}" alt="${project.name}" class="img-fluid mb-3">
                        <h6>Project Details</h6>
                        <p><strong>Category:</strong> ${getCategoryName(project.category)}</p>
                        <p><strong>Location:</strong> ${project.location}</p>
                        <p><strong>Year:</strong> ${project.year}</p>
                        <p><strong>Area:</strong> ${project.area}</p>
                        <p class="mt-3">${project.description}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// ===========================
// Load Content from Admin Panel
// ===========================
function loadContentFromStorage() {
    // Load Hero content
    const heroTitle = localStorage.getItem('heroTitle');
    const heroSubtitle = localStorage.getItem('heroSubtitle');
    
    if (heroTitle) {
        const heroTitleElement = document.querySelector('.hero-title');
        if (heroTitleElement) {
            heroTitleElement.textContent = heroTitle;
        }
    }
    
    if (heroSubtitle) {
        const heroSubtitleElement = document.querySelector('.hero-subtitle');
        if (heroSubtitleElement) {
            heroSubtitleElement.textContent = heroSubtitle;
        }
    }
    
    // Load About content
    const aboutText = localStorage.getItem('aboutText');
    if (aboutText) {
        const aboutParagraphs = document.querySelectorAll('.about-text');
        if (aboutParagraphs.length > 0) {
            // Replace first paragraph with the custom text
            aboutParagraphs[0].textContent = aboutText;
            // Hide second paragraph if exists
            if (aboutParagraphs.length > 1) {
                aboutParagraphs[1].style.display = 'none';
            }
        }
    }
    
    // Load counter values if available
    const yearsExp = localStorage.getItem('yearsExperience');
    const completedProjects = localStorage.getItem('completedProjects');
    const happyClients = localStorage.getItem('happyClients');
    
    if (yearsExp) {
        const yearsCounter = document.querySelector('.counter[data-target="15"]');
        if (yearsCounter) {
            yearsCounter.setAttribute('data-target', yearsExp);
        }
    }
    
    if (completedProjects) {
        const projectsCounter = document.querySelector('.counter[data-target="250"]');
        if (projectsCounter) {
            projectsCounter.setAttribute('data-target', completedProjects);
        }
    }
    
    if (happyClients) {
        const clientsCounter = document.querySelector('.counter[data-target="180"]');
        if (clientsCounter) {
            clientsCounter.setAttribute('data-target', happyClients);
        }
    }
}

// ===========================
// Load Services from Admin Panel
// ===========================
function loadServicesFromStorage() {
    const servicesContainer = document.querySelector('#services .row.g-4');
    if (!servicesContainer) return;

    // Get services from localStorage
    const services = JSON.parse(localStorage.getItem('services')) || null;
    
    if (!services || services.length === 0) return; // Keep default services if none added

    // Clear existing services
    servicesContainer.innerHTML = '';

    // Icon mapping
    const iconMap = {
        'fa-drafting-compass': 'fas fa-drafting-compass',
        'fa-couch': 'fas fa-couch',
        'fa-hard-hat': 'fas fa-hard-hat',
        'fa-tree': 'fas fa-tree',
        'fa-star': 'fas fa-star',
        'fa-pencil-ruler': 'fas fa-pencil-ruler',
        'fa-paint-brush': 'fas fa-paint-brush',
        'fa-hammer': 'fas fa-hammer',
        'fa-home': 'fas fa-home',
        'fa-building': 'fas fa-building'
    };

    // Add services from storage
    services.forEach((service, index) => {
        const iconClass = iconMap[service.icon] || service.icon || 'fas fa-star';
        const serviceCard = `
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="service-card">
                    <div class="service-icon">
                        <i class="${iconClass}"></i>
                    </div>
                    <h4 class="service-title">${service.title || service.titleAr}</h4>
                    <p class="service-description">
                        ${service.description}
                    </p>
                </div>
            </div>
        `;
        servicesContainer.innerHTML += serviceCard;
    });

    // Reinitialize AOS for new elements
    AOS.refresh();
}

// ===========================
// Navbar Scroll Effect
// ===========================
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===========================
// Smooth Scroll for Navigation Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// ===========================
// Active Navigation Link on Scroll
// ===========================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===========================
// Animated Counters
// ===========================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Trigger counter animation when in viewport
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            animateCounter(entry.target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
});

// ===========================
// Projects Filter
// ===========================
function initializeProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            const projectItems = document.querySelectorAll('.project-item');

            projectItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    if (item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
}

// Initialize filter after projects are loaded
document.addEventListener('DOMContentLoaded', function() {
    loadContentFromStorage();
    loadProjectsFromStorage();
    loadServicesFromStorage();
    initializeProjectFilter();
});

// ===========================
// Contact Form Submission
// ===========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    // Basic validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Save message to admin panel
    saveMessageToAdmin(name, email, phone, message);

    // Show success message
    alert(`Thank you, ${name}! Your message has been sent successfully. We will get back to you soon.`);

    // Reset form
    contactForm.reset();
});

// Function to save contact messages for admin
function saveMessageToAdmin(name, email, phone, message) {
    let messages = JSON.parse(localStorage.getItem('messages')) || [];
    
    const newMessage = {
        id: messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1,
        name: name,
        email: email,
        phone: phone || 'Not provided',
        message: message,
        date: new Date().toISOString().split('T')[0]
    };
    
    messages.push(newMessage);
    localStorage.setItem('messages', JSON.stringify(messages));
}

// ===========================
// Form Input Animation
// ===========================
const formInputs = document.querySelectorAll('.form-control');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        if (this.value === '') {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ===========================
// Lazy Load Images
// ===========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// Project Modal Image Gallery (Optional Enhancement)
// ===========================
document.querySelectorAll('.btn-view-project').forEach(button => {
    button.addEventListener('click', function() {
        // Add any additional modal functionality here
        console.log('Project modal opened');
    });
});

// ===========================
// Scroll to Top Button (Optional)
// ===========================
// Create scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #c9a961, #1e3a5f);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    z-index: 1000;
    transition: all 0.3s ease;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// Scroll to top on click
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect for scroll to top button
scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.boxShadow = '0 6px 15px rgba(0,0,0,0.3)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
});

// ===========================
// Loading Animation (Optional)
// ===========================
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Remove any loading overlay if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
});

// ===========================
// Social Media Share (Optional Enhancement)
// ===========================
function shareOnSocialMedia(platform) {
    const url = window.location.href;
    const title = document.title;
    
    let shareUrl;
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// ===========================
// Prevent Default for Empty Href Links
// ===========================
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
    });
});

// ===========================
// Mobile Menu Close on Click Outside
// ===========================
document.addEventListener('click', function(event) {
    const navbar = document.querySelector('.navbar-collapse');
    const toggler = document.querySelector('.navbar-toggler');
    
    if (navbar.classList.contains('show') && 
        !navbar.contains(event.target) && 
        !toggler.contains(event.target)) {
        toggler.click();
    }
});

// ===========================
// Console Welcome Message
// ===========================
console.log('%c Welcome to Arcline Architecture! ', 'background: #c9a961; color: #fff; font-size: 20px; padding: 10px;');
console.log('%c Innovative Architecture for Modern Living ', 'background: #1e3a5f; color: #fff; font-size: 14px; padding: 5px;');

// ===========================
// Performance Optimization
// ===========================
// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions if needed
// const efficientScrollHandler = debounce(function() {
//     // Your scroll handler code
// }, 10);
// window.addEventListener('scroll', efficientScrollHandler);
