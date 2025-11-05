// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
    setupEventListeners();
    initializeAnimations();
    initializeJobBoard();
    
    // Test if functions are available
    console.log('registerEvent function available:', typeof registerEvent);
    console.log('openModal function available:', typeof openModal);
});

function initializeApp() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Initialize floating elements animation
    animateFloatingElements();
}

function setupEventListeners() {
    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Registration form submission
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationForm);
    }
    
    // Initialize additional functionality
    initializeSearch();
    initializeTooltips();
    initializeNewsFilter();
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Add service card interactions
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const serviceName = card.querySelector('h3').textContent;
            showServiceDetails(serviceName);
        });
    });
}

function initializeAnimations() {
    // Add scroll animations
    animateOnScroll();
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add hover effects to portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

function animateFloatingElements() {
    const elements = document.querySelectorAll('.element');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.5}s`;
    });
}

// Enhanced scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .feature, .portfolio-item, .contact-item, .news-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

// Throttled scroll event for better performance
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(animateOnScroll);
        ticking = true;
    }
}

window.addEventListener('scroll', () => {
    ticking = false;
    requestTick();
});

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Close chatbot when navigating to home
        if (sectionId === 'home' || sectionId === '') {
            closeChatbot();
        }
    }
}

function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Validate form data
    if (!validateForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Form validation function
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject || data.subject.trim().length < 5) {
        errors.push('Subject must be at least 5 characters long');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

function handleSearch(event) {
    const query = event.target.value.toLowerCase();
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(query) || description.includes(query)) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            card.style.display = query ? 'none' : 'block';
        }
    });
}

// Comprehensive Modal System
function openModal(type, data) {
    console.log('openModal called with type:', type, 'data:', data);
    // Handle both old-style modalId calls and new-style type/data calls
    if (typeof type === 'string' && !data) {
        // Old-style modal by ID
        console.log('Opening modal by ID:', type);
        const modal = document.getElementById(type);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        } else {
            console.error('Modal not found:', type);
        }
        return;
    }
    
    // New-style dynamic modal creation
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'dynamicModal';
    
    let content = '';
    
    if (type === 'eventDetails') {
        content = `
            <div class="modal-content event-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>${data.title}</h2>
                <div class="event-modal-info">
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">Date:</span>
                            <span class="value">${data.date}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Time:</span>
                            <span class="value">${data.time}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Location:</span>
                            <span class="value">${data.location}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Max Participants:</span>
                            <span class="value">${data.maxParticipants}</span>
                        </div>
                    </div>
                </div>
                <div class="event-description">
                    <h3>Event Description</h3>
                    <p>${data.description}</p>
                </div>
                <div class="event-agenda">
                    <h3>Agenda</h3>
                    <ul>
                        ${data.agenda.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="event-requirements">
                    <h3>Requirements</h3>
                    <p>${data.requirements}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="registerEvent('${(data.id) ? data.id : data.title.toLowerCase().replace(/\s+/g, '-')}')">Register Now</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        `;
    } else if (type === 'eventRegister') {
        content = `
            <div class="modal-content event-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>Register for ${data.title}</h2>
                <p><strong>Date:</strong> ${data.date} &nbsp; <strong>Time:</strong> ${data.time}</p>
                <p><strong>Location:</strong> ${data.location}</p>
                <form id="eventRegistrationForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="eventName">Full Name *</label>
                            <input type="text" id="eventName" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="eventEmail">Email *</label>
                            <input type="email" id="eventEmail" name="email" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="eventPhone">Phone *</label>
                            <input type="tel" id="eventPhone" name="phone" required>
                        </div>
                        <div class="form-group">
                            <label for="eventNotes">Notes (optional)</label>
                            <input type="text" id="eventNotes" name="notes" placeholder="Team name, special needs, etc.">
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button type="submit" class="btn btn-primary">Confirm Registration</button>
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    </div>
                </form>
            </div>
        `;
    } else if (type === 'courseDetails') {
        content = `
            <div class="modal-content course-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>${data.title}</h2>
                <div class="course-modal-info">
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">Duration:</span>
                            <span class="value">${data.duration}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Fee:</span>
                            <span class="value">${data.fee}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Instructor:</span>
                            <span class="value">${data.instructor}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Certification:</span>
                            <span class="value">${data.certification}</span>
                        </div>
                    </div>
                </div>
                <div class="course-description">
                    <h3>Course Description</h3>
                    <p>${data.description}</p>
                </div>
                <div class="course-curriculum">
                    <h3>Curriculum</h3>
                    <ul>
                        ${data.curriculum.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="course-requirements">
                    <h3>Requirements</h3>
                    <p>${data.requirements}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="enrollCourse('${data.title.toLowerCase().replace(/\s+/g, '-')}')">Enroll Now</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        `;
    }
    
    modal.innerHTML = content;
    document.body.appendChild(modal);
    modal.style.display = 'flex';

    // Bind event registration form submission if present
    const eventForm = document.getElementById('eventRegistrationForm');
    if (eventForm) {
        eventForm.addEventListener('submit', (e) => submitEventRegistration(e, data));
    }
}

function closeModal(modalId) {
    // Handle both old-style modalId calls and new-style dynamic modal closing
    if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    } else {
        // Close dynamic modal
        const modal = document.getElementById('dynamicModal');
        if (modal) {
            modal.remove();
        }
    }
}

// Tooltip functionality
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(event) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = event.target.getAttribute('data-tooltip');
    document.body.appendChild(tooltip);
    
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add typing effect to hero title
function typeWriter() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function type() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        
        setTimeout(type, 1000);
    }
}

// Initialize typing effect after page load
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});

// Header scroll effect
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// Add scroll event listener
window.addEventListener('scroll', handleHeaderScroll);

// Program Details Update
function updateProgramDetails() {
    const programSelect = document.getElementById('program');
    const programDetails = document.getElementById('programDetails');
    const duration = document.getElementById('programDuration');
    const fee = document.getElementById('programFee');
    const instructor = document.getElementById('programInstructor');
    
    if (programSelect.value) {
        const selectedOption = programSelect.options[programSelect.selectedIndex];
        duration.textContent = selectedOption.dataset.duration;
        fee.textContent = `KES ${parseInt(selectedOption.dataset.fee).toLocaleString()}`;
        instructor.textContent = selectedOption.dataset.instructor;
        programDetails.style.display = 'block';
    } else {
        programDetails.style.display = 'none';
    }
}

// Course Filtering
function initializeCourseFilter() {
    const filterButtons = document.querySelectorAll('.courses-filter .filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            courseCards.forEach(card => {
                if (filter === 'all' || card.dataset.level === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Course Actions
function enrollCourse(courseId) {
    // Scroll to registration form and pre-fill program
    const registrationSection = document.getElementById('registration');
    const programSelect = document.getElementById('program');
    
    if (registrationSection && programSelect) {
        programSelect.value = courseId;
        updateProgramDetails();
        registrationSection.scrollIntoView({ behavior: 'smooth' });
        
        // Show notification
        showNotification('Please complete the registration form below to enroll in this course.', 'info');
    }
}

function viewCourseDetails(courseId) {
    const courseData = getCourseDetails(courseId);
    openModal('courseDetails', courseData);
}

function getCourseDetails(courseId) {
    const courses = {
        'computer-classes': {
            title: 'Computer Classes',
            duration: '8 weeks',
            fee: 'KES 25,000',
            instructor: 'John Mwangi',
            description: 'Master essential computer skills from basics to advanced productivity tools. This comprehensive program covers everything from basic computer operations to advanced software applications.',
            curriculum: [
                'Computer Basics & Operating Systems',
                'Microsoft Office Suite (Word, Excel, PowerPoint)',
                'Internet & Email Management',
                'File Management & Organization',
                'Basic Troubleshooting',
                'Digital Security & Privacy',
                'Productivity Tools & Software',
                'Final Project & Assessment'
            ],
            requirements: 'No prior experience required',
            certification: 'Certificate of Completion'
        },
        'web-development-classes': {
            title: 'Web Development Classes',
            duration: '12 weeks',
            fee: 'KES 45,000',
            instructor: 'Sarah Wanjiku',
            description: 'Learn modern web development with HTML, CSS, JavaScript, and React. Build responsive websites and web applications from scratch.',
            curriculum: [
                'HTML5 & CSS3 Fundamentals',
                'JavaScript Programming',
                'Responsive Web Design',
                'React.js Framework',
                'Node.js & Express',
                'Database Integration',
                'Version Control with Git',
                'Deployment & Hosting',
                'Project Portfolio Development'
            ],
            requirements: 'Basic computer skills recommended',
            certification: 'Web Development Certificate'
        }
        // Add more courses as needed
    };
    
    return courses[courseId] || courses['computer-classes'];
}

// Newsletter Subscription
function handleNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('newsletterEmail').value;
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate subscription
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        form.reset();
    });
}

// Enhanced Modal System - REMOVED DUPLICATE

// Initialize all new features
document.addEventListener('DOMContentLoaded', () => {
    initializeCourseFilter();
    handleNewsletterForm();
    initializeEventFilter();
    initializeGalleryFilter();
    initializeJobFilter();
    initializeChatbot();
    initializeLoginForms();
    initializeForum();
    initializeBooking();
    initializePortfolio();
    initializePayments();
    initializeEnhancedFeatures();
    
    // Ensure chatbot is working
    console.log('Chatbot initialized:', document.getElementById('chatbotContainer'));
    
    // Fallback initialization for chatbot (idempotent)
    setTimeout(() => {
        const toggle = document.querySelector('.chatbot-toggle');
        const closeBtn = document.querySelector('.chatbot-close');
        const input = document.getElementById('chatbotInput');
        const sendBtn = document.querySelector('.chatbot-input button');

        if (toggle && !toggle.dataset.bound) {
            console.log('Binding chatbot toggle (fallback)');
            toggle.addEventListener('click', toggleChatbot);
            toggle.dataset.bound = 'true';
        }

        if (closeBtn && !closeBtn.dataset.bound) {
            console.log('Binding chatbot close (fallback)');
            closeBtn.addEventListener('click', toggleChatbot);
            closeBtn.dataset.bound = 'true';
        }

        if (input && !input.dataset.bound) {
            console.log('Binding chatbot input keypress (fallback)');
            input.addEventListener('keypress', handleChatbotKeypress);
            input.dataset.bound = 'true';
        }

        if (sendBtn && !sendBtn.dataset.bound) {
            console.log('Binding chatbot send button (fallback)');
            sendBtn.addEventListener('click', sendChatbotMessage);
            sendBtn.dataset.bound = 'true';
        }
    }, 1000);
});

// Enhanced Features
function initializeEnhancedFeatures() {
    initializeScrollAnimations();
    initializeScrollProgress();
    initializeParallaxEffects();
    initializeTypingEffect();
    initializeParticleSystem();
    initializeSmoothScrolling();
    initializeLazyLoading();
    initializePerformanceOptimizations();
    initializeJobBoard();
}

// Job Board Functions
function initializeJobBoard() {
    // Initialize job filter buttons
    const filterButtons = document.querySelectorAll('.jobs-filter .filter-btn');
    const jobCards = document.querySelectorAll('.job-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter job cards
            jobCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-type') === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Job Application Functions
function applyJob(jobId) {
    console.log('Applying for job:', jobId);
    
    // Show application modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Apply for Job</h3>
                <button class="modal-close" onclick="closeModal(this)">&times;</button>
            </div>
            <div class="modal-body">
                <form id="jobApplicationForm" onsubmit="submitJobApplication(event, '${jobId}')">
                    <div class="form-group">
                        <label for="applicantName">Full Name *</label>
                        <input type="text" id="applicantName" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="applicantEmail">Email *</label>
                        <input type="email" id="applicantEmail" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="applicantPhone">Phone Number</label>
                        <input type="tel" id="applicantPhone" name="phone">
                    </div>
                    <div class="form-group">
                        <label for="applicantExperience">Years of Experience</label>
                        <select id="applicantExperience" name="experience">
                            <option value="0-1">0-1 years</option>
                            <option value="1-3">1-3 years</option>
                            <option value="3-5">3-5 years</option>
                            <option value="5+">5+ years</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="applicantResume">Resume/CV (URL)</label>
                        <input type="url" id="applicantResume" name="resume" placeholder="https://...">
                    </div>
                    <div class="form-group">
                        <label for="applicantCover">Cover Letter</label>
                        <textarea id="applicantCover" name="cover" rows="4" placeholder="Tell us why you're interested in this position..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" onclick="closeModal(this.closest('.modal'))">Cancel</button>
                        <button type="submit" class="btn btn-primary">Submit Application</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Add animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

function viewJobDetails(jobId) {
    console.log('Viewing job details:', jobId);
    
    // Job details data
    const jobDetails = {
        'frontend-dev': {
            title: 'Frontend Developer',
            company: 'TechNairobi Ltd',
            type: 'Full-time',
            location: 'Nairobi, Kenya',
            salary: 'KSh 80,000 - 120,000',
            description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user-facing web applications using modern JavaScript frameworks.',
            requirements: [
                '3+ years of experience in frontend development',
                'Proficiency in React.js, Vue.js, or Angular',
                'Strong knowledge of HTML5, CSS3, and JavaScript ES6+',
                'Experience with responsive design and mobile-first approach',
                'Familiarity with version control systems (Git)',
                'Experience with RESTful APIs and AJAX'
            ],
            responsibilities: [
                'Develop and maintain user-facing web applications',
                'Collaborate with designers and backend developers',
                'Optimize applications for maximum speed and scalability',
                'Ensure cross-browser compatibility',
                'Write clean, maintainable, and efficient code'
            ],
            benefits: [
                'Competitive salary and benefits package',
                'Flexible working hours',
                'Professional development opportunities',
                'Health insurance coverage',
                'Team building activities'
            ]
        },
        'web-intern': {
            title: 'Web Development Intern',
            company: 'StartupHub Kenya',
            type: 'Internship',
            location: 'Remote',
            salary: 'KSh 15,000 - 25,000',
            description: 'Join our internship program and gain hands-on experience in web development. Perfect for students and recent graduates looking to start their tech career.',
            requirements: [
                'Basic knowledge of HTML, CSS, and JavaScript',
                'Currently enrolled in or recently graduated from a computer science program',
                'Eagerness to learn and grow',
                'Good communication skills',
                'Portfolio of projects (preferred)'
            ],
            responsibilities: [
                'Assist in developing web applications',
                'Learn and apply modern web development practices',
                'Collaborate with the development team',
                'Participate in code reviews and team meetings',
                'Complete assigned projects and tasks'
            ],
            benefits: [
                'Mentorship from senior developers',
                'Real-world project experience',
                'Certificate of completion',
                'Potential for full-time employment',
                'Networking opportunities'
            ]
        },
        'graphic-designer': {
            title: 'Graphic Designer',
            company: 'Creative Agency Ltd',
            type: 'Part-time',
            location: 'Nairobi, Kenya',
            salary: 'KSh 25,000/month',
            description: 'We are looking for a creative Graphic Designer to join our team. You will be responsible for creating visual designs for our clients\' brands and marketing materials.',
            requirements: [
                '2+ years of experience in graphic design',
                'Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
                'Experience with Figma or similar design tools',
                'Strong portfolio showcasing creative work',
                'Understanding of brand guidelines and design principles',
                'Good communication and collaboration skills'
            ],
            responsibilities: [
                'Create visual designs for marketing materials',
                'Develop brand identities and guidelines',
                'Design social media graphics and content',
                'Collaborate with clients and team members',
                'Ensure designs meet brand standards and requirements'
            ],
            benefits: [
                'Flexible working hours',
                'Creative and collaborative work environment',
                'Opportunity to work with diverse clients',
                'Professional development opportunities',
                'Competitive compensation'
            ]
        },
        'backend-dev': {
            title: 'Backend Developer',
            company: 'TechCorp Africa',
            type: 'Remote',
            location: 'Remote',
            salary: 'KSh 100,000 - 150,000',
            description: 'We are seeking an experienced Backend Developer to join our remote team. You will be responsible for building scalable backend systems and APIs for our growing platform.',
            requirements: [
                '3+ years of experience in backend development',
                'Proficiency in Node.js, Python, or similar backend technologies',
                'Experience with databases (MongoDB, PostgreSQL, MySQL)',
                'Knowledge of RESTful API design and development',
                'Experience with cloud platforms (AWS, Azure, GCP)',
                'Understanding of microservices architecture'
            ],
            responsibilities: [
                'Design and develop scalable backend systems',
                'Build and maintain RESTful APIs',
                'Optimize database performance and queries',
                'Implement security best practices',
                'Collaborate with frontend developers and DevOps team',
                'Write clean, maintainable, and well-documented code'
            ],
            benefits: [
                'Fully remote work environment',
                'Competitive salary and benefits',
                'Flexible working hours',
                'Professional development budget',
                'Health insurance coverage',
                'Team building activities and retreats'
            ]
        }
    };
    
    const job = jobDetails[jobId];
    if (!job) {
        showNotification('Job details not found', 'error');
        return;
    }
    
    // Show job details modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content job-details-modal">
            <div class="modal-header">
                <h3>${job.title}</h3>
                <button class="modal-close" onclick="closeModal(this)">&times;</button>
            </div>
            <div class="modal-body">
                <div class="job-info">
                    <div class="job-meta">
                        <div class="meta-item">
                            <i class="fas fa-building"></i>
                            <span>${job.company}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-briefcase"></i>
                            <span>${job.type}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${job.location}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-money-bill-wave"></i>
                            <span>${job.salary}</span>
                        </div>
                    </div>
                    
                    <div class="job-section">
                        <h4>Job Description</h4>
                        <p>${job.description}</p>
                    </div>
                    
                    <div class="job-section">
                        <h4>Requirements</h4>
                        <ul>
                            ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="job-section">
                        <h4>Responsibilities</h4>
                        <ul>
                            ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="job-section">
                        <h4>Benefits</h4>
                        <ul>
                            ${job.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="btn btn-outline" onclick="closeModal(this.closest('.modal'))">Close</button>
                    <button class="btn btn-primary" onclick="applyJob('${jobId}'); closeModal(this.closest('.modal'))">Apply Now</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Add animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

function submitJobApplication(event, jobId) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const applicationData = Object.fromEntries(formData.entries());
    
    // Add job ID to application data
    applicationData.jobId = jobId;
    applicationData.timestamp = new Date().toISOString();
    
    console.log('Job application submitted:', applicationData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Close modal
        closeModal(form.closest('.modal'));
        
        // Show success message
        showNotification('Application submitted successfully! We will contact you soon.', 'success');
        
        // Reset form
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function closeModal(modal) {
    if (typeof modal === 'object' && modal.closest) {
        modal = modal.closest('.modal');
    }
    
    if (modal) {
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        modal.style.opacity = '0';
        
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Enhanced Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll('.animate-on-scroll, .animate-fade-in-left, .animate-fade-in-right, .animate-scale-in').forEach(el => {
        observer.observe(el);
    });
}

// Scroll Progress Indicator
function initializeScrollProgress() {
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    scrollIndicator.innerHTML = '<div class="scroll-progress"></div>';
    document.body.appendChild(scrollIndicator);

    const progressBar = scrollIndicator.querySelector('.scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Enhanced Parallax Effects
function initializeParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero-visual, .element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Enhanced Typing Effect
function initializeTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid var(--primary-color)';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
}

// Particle System for Hero Section
function initializeParticleSystem() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    heroSection.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = heroSection.offsetWidth;
        canvas.height = heroSection.offsetHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.5 + 0.2
        };
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width || particle.y < 0 || particle.y > canvas.height) {
                particles[index] = createParticle();
            }
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(37, 99, 235, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }

    // Initialize particles
    for (let i = 0; i < 50; i++) {
        particles.push(createParticle());
    }

    resizeCanvas();
    animateParticles();
    
    window.addEventListener('resize', resizeCanvas);
}

// Smooth Scrolling Enhancement
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close chatbot when navigating to home
                if (this.getAttribute('href') === '#home' || this.getAttribute('href') === '#') {
                    closeChatbot();
                }
            }
        });
    });
    
    // Also handle home button clicks and logo clicks
    document.querySelectorAll('button[onclick*="scrollToSection"], button[onclick*="home"], .nav-brand, .logo').forEach(element => {
        element.addEventListener('click', function() {
            closeChatbot();
        });
    });
    
    // Handle navigation links that go to home
    document.querySelectorAll('a[href="#home"], a[href="#"]').forEach(link => {
        link.addEventListener('click', function() {
            closeChatbot();
        });
    });
}

function closeChatbot() {
    const chatbotContainer = document.getElementById('chatbotContainer');
    if (chatbotContainer && chatbotContainer.classList.contains('active')) {
        chatbotContainer.classList.remove('active');
        console.log('Chatbot closed due to home navigation');
    }
}

// Lazy Loading for Images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Performance Optimizations
function initializePerformanceOptimizations() {
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Scroll-based animations
            updateScrollAnimations();
        }, 10);
    });

    // Throttle resize events
    let resizeTimeout;
    window.addEventListener('resize', () => {
        if (resizeTimeout) {
            clearTimeout(resizeTimeout);
        }
        resizeTimeout = setTimeout(() => {
            // Resize-based updates
            updateLayoutOnResize();
        }, 100);
    });
}

function updateScrollAnimations() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.element');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
}

function updateLayoutOnResize() {
    // Update any layout-dependent features
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const canvas = heroSection.querySelector('canvas');
        if (canvas) {
            canvas.width = heroSection.offsetWidth;
            canvas.height = heroSection.offsetHeight;
        }
    }
}

// Enhanced Notification System
function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add icon based on type
    const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
    notification.innerHTML = `<span style="margin-right: 10px;">${icon}</span>${message}`;
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// Enhanced Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('error');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Enhanced Loading States
function showLoading(element) {
    element.classList.add('loading');
    const originalText = element.textContent;
    element.dataset.originalText = originalText;
    element.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
}

function hideLoading(element) {
    element.classList.remove('loading');
    element.textContent = element.dataset.originalText || 'Submit';
}

// Enhanced Keyboard Navigation
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // ESC key closes modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display !== 'none') {
                    closeModal();
                }
            });
        }
        
        // Enter key activates focused elements
        if (e.key === 'Enter') {
            const focused = document.activeElement;
            if (focused && focused.classList.contains('service-card')) {
                focused.click();
            }
        }
    });
}

// Initialize keyboard navigation
initializeKeyboardNavigation();

// Test function for chatbot (can be called from browser console)
function testChatbot() {
    console.log('Testing chatbot...');
    console.log('Toggle button:', document.querySelector('.chatbot-toggle'));
    console.log('Container:', document.getElementById('chatbotContainer'));
    console.log('Input:', document.getElementById('chatbotInput'));
    console.log('Messages:', document.getElementById('chatbotMessages'));
    
    // Test toggle
    toggleChatbot();
    setTimeout(() => {
        console.log('Container active:', document.getElementById('chatbotContainer').classList.contains('active'));
        toggleChatbot();
    }, 2000);
}

// Make test function globally available
window.testChatbot = testChatbot;

// Community Forum Functions
function initializeForum() {
    // Forum functionality will be handled by individual functions
}

function joinForum(category) {
    showNotification(`Joining ${category} discussion...`, 'info');
    // Simulate forum join
    setTimeout(() => {
        showNotification('Forum access feature coming soon!', 'info');
    }, 1000);
}

function openForumLogin() {
    showNotification('Forum login feature coming soon!', 'info');
}

function viewRecentPosts() {
    showNotification('Recent posts feature coming soon!', 'info');
}

// Booking System Functions
function initializeBooking() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingForm);
    }
    
    // Set minimum date to today
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
}

function updateConsultationPrice() {
    const consultationType = document.getElementById('consultationType');
    const bookingSummary = document.getElementById('bookingSummary');
    const summaryType = document.getElementById('summaryType');
    const summaryPrice = document.getElementById('summaryPrice');
    
    if (consultationType.value) {
        const selectedOption = consultationType.options[consultationType.selectedIndex];
        const price = selectedOption.dataset.price;
        
        summaryType.textContent = selectedOption.textContent;
        summaryPrice.textContent = price === '0' ? 'Free' : `KES ${parseInt(price).toLocaleString()}`;
        bookingSummary.style.display = 'block';
    } else {
        bookingSummary.style.display = 'none';
    }
}

function handleBookingForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    // Show loading state
    submitBtn.classList.add('loading');
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    
    // Simulate booking process
    setTimeout(() => {
        // Hide loading state
        submitBtn.classList.remove('loading');
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        
        // Show success message
        showNotification('Consultation booked successfully! We will contact you soon.', 'success');
        form.reset();
        document.getElementById('bookingSummary').style.display = 'none';
    }, 2000);
}

// Portfolio Functions
function initializePortfolio() {
    const filterButtons = document.querySelectorAll('.portfolio-filter .filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

function viewPortfolioItem(itemId) {
    const portfolioData = getPortfolioData(itemId);
    openModal('portfolioDetails', portfolioData);
}

function visitPortfolioLink(itemId) {
    showNotification('Portfolio link feature coming soon!', 'info');
}

function getPortfolioData(itemId) {
    const portfolio = {
        'ecommerce-site': {
            title: 'E-commerce Website',
            description: 'Modern e-commerce platform built with React.js and Node.js',
            technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
            features: [
                'User authentication and authorization',
                'Product catalog with search and filtering',
                'Shopping cart and checkout process',
                'Payment integration',
                'Admin dashboard for inventory management'
            ],
            client: 'Local Retailer',
            duration: '3 months',
            team: '2 developers'
        }
    };
    
    return portfolio[itemId] || portfolio['ecommerce-site'];
}

// Payment Functions
function initializePayments() {
    // Payment functionality will be handled by individual functions
}

function initiateMpesaPayment() {
    showNotification('M-Pesa payment integration coming soon!', 'info');
}

function initiatePayPalPayment() {
    showNotification('PayPal payment integration coming soon!', 'info');
}

function showBankDetails() {
    const bankDetails = `
        Bank: Equity Bank
        Account Name: Elgon Tech Hub
        Account Number: 1234567890
        Branch: Kitale Branch
    `;
    
    showNotification('Bank details copied to clipboard!', 'success');
    // In a real implementation, you would copy to clipboard
}

// Enhanced Modal System for new features - REMOVED DUPLICATE

// Event Filtering
function initializeEventFilter() {
    const filterButtons = document.querySelectorAll('.events-filter .filter-btn');
    const eventCards = document.querySelectorAll('.event-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            eventCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Event Actions
function registerEvent(eventId) {
    console.log('registerEvent called with:', eventId);
    try {
        const eventData = getEventDetails(eventId);
        console.log('Event data:', eventData);
        openModal('eventRegister', { id: eventId, ...eventData });
    } catch (error) {
        console.error('Error in registerEvent:', error);
        alert('Error: ' + error.message);
    }
}

function viewEventDetails(eventId) {
    const eventData = getEventDetails(eventId);
    openModal('eventDetails', { id: eventId, ...eventData });
}

function getEventDetails(eventId) {
    const events = {
        'web-dev-workshop': {
            title: 'Web Development Workshop',
            date: 'March 15, 2025',
            time: '9:00 AM - 5:00 PM',
            location: 'Elgon Tech Hub',
            description: 'Learn modern web development techniques with hands-on projects. This intensive workshop covers HTML5, CSS3, JavaScript, and React.js.',
            agenda: [
                '9:00 AM - Introduction to Web Development',
                '10:30 AM - HTML5 & CSS3 Fundamentals',
                '12:00 PM - Lunch Break',
                '1:00 PM - JavaScript Programming',
                '3:00 PM - React.js Framework',
                '4:30 PM - Project Development',
                '5:00 PM - Q&A and Networking'
            ],
            requirements: 'Basic computer skills, laptop required',
            maxParticipants: 25
        },
        'tech-hackathon': {
            title: 'Tech Innovation Hackathon',
            date: 'March 22-24, 2025',
            time: 'Friday 6:00 PM - Sunday 6:00 PM',
            location: 'Tech Hub Campus',
            description: '48-hour coding competition with prizes and networking opportunities.',
            agenda: [
                'Day 1 - Team formation and ideation',
                'Day 2 - Prototyping and mentorship',
                'Day 3 - Final touches and demos'
            ],
            requirements: 'Laptop, chargers, and great ideas!',
            maxParticipants: 50
        },
        'career-meetup': {
            title: 'Tech Career Meetup',
            date: 'March 28, 2025',
            time: '6:00 PM - 8:00 PM',
            location: 'Conference Room',
            description: 'Network with industry professionals and learn about career opportunities.',
            agenda: [
                '6:00 PM - Welcome and introductions',
                '6:30 PM - Panel discussion',
                '7:30 PM - Q&A and networking'
            ],
            requirements: 'Bring your questions and resumes.',
            maxParticipants: 40
        }
    };
    
    return events[eventId] || events['web-dev-workshop'];
}

// Gallery Filtering
function initializeGalleryFilter() {
    const filterButtons = document.querySelectorAll('.gallery-filter .filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

function openGalleryModal(imageId) {
    const galleryData = getGalleryData(imageId);
    openModal('galleryModal', galleryData);
}

function getGalleryData(imageId) {
    const gallery = {
        'training-1': {
            title: 'Web Development Class',
            description: 'Students learning React.js in our modern computer lab',
            date: 'March 10, 2025',
            category: 'Training'
        }
    };
    
    return gallery[imageId] || gallery['training-1'];
}

// Job Filtering
function initializeJobFilter() {
    const filterButtons = document.querySelectorAll('.jobs-filter .filter-btn');
    const jobCards = document.querySelectorAll('.job-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            
            jobCards.forEach(card => {
                if (filter === 'all' || card.dataset.type === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function applyJob(jobId) {
    showNotification('Job application feature coming soon!', 'info');
}

function viewJobDetails(jobId) {
    const jobData = getJobDetails(jobId);
    openModal('jobDetails', jobData);
}

function getJobDetails(jobId) {
    const jobs = {
        'frontend-dev': {
            title: 'Frontend Developer',
            company: 'TechNairobi Ltd',
            location: 'Nairobi, Kenya',
            salary: 'KES 80,000 - 120,000',
            type: 'Full-time',
            description: 'We are looking for a skilled frontend developer with experience in React.js and modern web technologies.',
            requirements: [
                '3+ years experience in frontend development',
                'Proficiency in React.js, JavaScript, HTML5, CSS3',
                'Experience with responsive design',
                'Knowledge of version control (Git)',
                'Strong problem-solving skills'
            ],
            benefits: [
                'Competitive salary',
                'Health insurance',
                'Flexible working hours',
                'Professional development opportunities'
            ]
        }
    };
    
    return jobs[jobId] || jobs['frontend-dev'];
}

// Mentorship
function requestMentorship(mentorId) {
    showNotification('Mentorship request feature coming soon!', 'info');
}

// Chatbot Functionality
function initializeChatbot() {
    console.log('Initializing chatbot...');
    
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.querySelector('.chatbot-input button');
    const chatbotClose = document.querySelector('.chatbot-close');
    
    console.log('Chatbot elements found:', {
        toggle: !!chatbotToggle,
        container: !!chatbotContainer,
        input: !!chatbotInput,
        close: !!chatbotClose
    });
    
    // Remove existing event listeners to avoid duplicates
    if (chatbotToggle) {
        chatbotToggle.removeEventListener('click', toggleChatbot);
        chatbotToggle.addEventListener('click', toggleChatbot);
    }
    
    if (chatbotClose) {
        chatbotClose.removeEventListener('click', toggleChatbot);
        chatbotClose.addEventListener('click', toggleChatbot);
    }
    
    if (chatbotInput) {
        chatbotInput.removeEventListener('keypress', handleChatbotKeypress);
        chatbotInput.addEventListener('keypress', handleChatbotKeypress);
    }
    if (chatbotSend) {
        chatbotSend.removeEventListener('click', sendChatbotMessage);
        chatbotSend.addEventListener('click', sendChatbotMessage);
    }
    
    // Add click outside to close
    document.addEventListener('click', (e) => {
        const chatbotWidget = document.getElementById('chatbot');
        
        if (chatbotContainer && chatbotContainer.classList.contains('active')) {
            if (!chatbotWidget.contains(e.target)) {
                chatbotContainer.classList.remove('active');
            }
        }
    });
    
    console.log('Chatbot initialization complete');
}

function handleChatbotKeypress(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        sendChatbotMessage();
    }
}

function toggleChatbot() {
    console.log('toggleChatbot called');
    const chatbotContainer = document.getElementById('chatbotContainer');
    console.log('Chatbot container found:', !!chatbotContainer);
    
    if (chatbotContainer) {
        const isActive = chatbotContainer.classList.contains('active');
        console.log('Current state:', isActive ? 'active' : 'inactive');
        
        chatbotContainer.classList.toggle('active');
        
        // Add welcome message and suggestions when opening
        if (!isActive) {
            console.log('Opening chatbot, adding welcome message');
            setTimeout(() => {
                addWelcomeMessage();
            }, 300);
        }
    } else {
        console.error('Chatbot container not found!');
    }
}

function addWelcomeMessage() {
    const messages = document.getElementById('chatbotMessages');
    if (!messages) return;
    
    // Check if welcome message already exists
    const existingWelcome = messages.querySelector('.welcome-message');
    if (existingWelcome) return;
    
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'chatbot-message bot-message welcome-message';
    welcomeDiv.innerHTML = `
        <p>You can ask me about:</p>
        <div style="margin: 0.5rem 0;">
            <button class="quick-suggestion" onclick="sendQuickMessage('courses')">Our Courses</button>
            <button class="quick-suggestion" onclick="sendQuickMessage('registration')">How to Register</button>
            <button class="quick-suggestion" onclick="sendQuickMessage('contact')">Contact Info</button>
            <button class="quick-suggestion" onclick="sendQuickMessage('pricing')">Pricing</button>
        </div>
    `;
    
    messages.appendChild(welcomeDiv);
    messages.scrollTop = messages.scrollHeight;
}

function sendQuickMessage(message) {
    const input = document.getElementById('chatbotInput');
    if (input) {
        input.value = message;
        sendChatbotMessage();
    }
}

function sendChatbotMessage() {
    console.log('sendChatbotMessage called');
    const input = document.getElementById('chatbotInput');
    const messages = document.getElementById('chatbotMessages');
    
    console.log('Elements found:', { input: !!input, messages: !!messages });
    
    if (!input || !messages) {
        console.error('Chatbot input or messages container not found!');
        return;
    }
    
    const message = input.value.trim();
    console.log('Message to send:', message);
    
    if (!message) {
        console.log('Empty message, not sending');
        return;
    }
    
    // Add user message
    addChatbotMessage(message, 'user');
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate bot response with typing delay
    setTimeout(() => {
        hideTypingIndicator();
        const botResponse = getChatbotResponse(message);
        console.log('Bot response:', botResponse);
        addChatbotMessage(botResponse, 'bot');
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
}

function showTypingIndicator() {
    const messages = document.getElementById('chatbotMessages');
    if (!messages) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    messages.appendChild(typingDiv);
    messages.scrollTop = messages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function addChatbotMessage(message, type) {
    console.log('addChatbotMessage called:', { message, type });
    const messages = document.getElementById('chatbotMessages');
    if (!messages) {
        console.error('Messages container not found!');
        return;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${type}-message`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
    console.log('Message added successfully');
}

function getChatbotResponse(userMessage) {
    const responses = {
        'greeting': [
            'Hello! Welcome to Elgon Tech Hub. How can I help you today?',
            'Hi there! I\'m here to help you with any questions about our programs and services.',
            'Greetings! What would you like to know about Elgon Tech Hub?'
        ],
        'courses': [
            'We offer comprehensive courses including Web Development, Graphic Design, Computer Classes, and Mobile Development. Each program is designed to give you practical skills for the job market.',
            'Our courses cover: Computer Classes, Web Development, Graphic Design, and Mobile Development. Would you like details about any specific program?',
            'We have beginner to advanced level courses in programming, design, and computer skills. Which area interests you most?'
        ],
        'registration': [
            'You can register by filling out our online registration form. Just scroll down to the "Registration" section or click the "Get Started" button.',
            'Registration is easy! Visit our registration section to choose your preferred program and fill out the form.',
            'To register, select your desired program from our courses and complete the registration form. We\'ll contact you with next steps.'
        ],
        'contact': [
            'You can reach us at +254 704 108140 or email info@elgontechhub.com. We\'re located in Trans Nzoia County, Kenya.',
            'Contact us at +254 704 108140 or info@elgontechhub.com. Our office is in Trans Nzoia County.',
            'For immediate assistance, call +254 704 108140 or email info@elgontechhub.com.'
        ],
        'pricing': [
            'Our course fees vary by program. Academic consultations are free, while career consultations cost KES 2,000 and technical reviews cost KES 3,000.',
            'Course pricing depends on the program. We offer flexible payment options including M-Pesa, PayPal, and bank transfers.',
            'We have different pricing for different programs. Contact us for specific course fees and payment options.'
        ],
        'location': [
            'We are located in Trans Nzoia County, Kenya. Our exact address is available when you contact us.',
            'Elgon Tech Hub is based in Trans Nzoia County, Kenya. We serve students from across the region.',
            'Our main office is in Trans Nzoia County, Kenya. We also offer online programs for remote students.'
        ],
        'default': [
            'Thank you for your message! I\'m here to help with questions about our courses, registration, or contact information. What would you like to know?',
            'I can help you with information about our programs, registration process, or contact details. What specific information do you need?',
            'Feel free to ask me about our courses, how to register, or how to contact us. I\'m here to help!'
        ]
    };
    
    const lowerMessage = userMessage.toLowerCase();
    
    // Enhanced keyword matching
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('good morning') || lowerMessage.includes('good afternoon') || lowerMessage.includes('good evening')) {
        return getRandomResponse(responses.greeting);
    } else if (lowerMessage.includes('course') || lowerMessage.includes('program') || lowerMessage.includes('learn') || lowerMessage.includes('training') || lowerMessage.includes('class')) {
        return getRandomResponse(responses.courses);
    } else if (lowerMessage.includes('register') || lowerMessage.includes('enroll') || lowerMessage.includes('apply') || lowerMessage.includes('join') || lowerMessage.includes('sign up')) {
        return getRandomResponse(responses.registration);
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('reach') || lowerMessage.includes('call')) {
        return getRandomResponse(responses.contact);
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('fee') || lowerMessage.includes('payment') || lowerMessage.includes('money')) {
        return getRandomResponse(responses.pricing);
    } else if (lowerMessage.includes('where') || lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('place')) {
        return getRandomResponse(responses.location);
    } else {
        return getRandomResponse(responses.default);
    }
}

function getRandomResponse(responseArray) {
    return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// Login Forms
function initializeLoginForms() {
    const adminForm = document.getElementById('adminLoginForm');
    const studentForm = document.getElementById('studentLoginForm');
    const trainerForm = document.getElementById('trainerLoginForm');
    
    if (adminForm) {
        adminForm.addEventListener('submit', handleAdminLogin);
    }
    
    if (studentForm) {
        studentForm.addEventListener('submit', handleStudentLogin);
    }
    
    if (trainerForm) {
        trainerForm.addEventListener('submit', handleTrainerLogin);
    }
}

function handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    
    // Simulate admin login
    if (email === 'admin@elgontechhub.com' && password === 'admin123') {
        showNotification('Admin login successful!', 'success');
        closeModal();
        // Redirect to admin dashboard
        setTimeout(() => {
            showNotification('Admin dashboard feature coming soon!', 'info');
        }, 1000);
    } else {
        showNotification('Invalid admin credentials!', 'error');
    }
}

function handleStudentLogin(e) {
    e.preventDefault();
    const email = document.getElementById('studentEmail').value;
    const password = document.getElementById('studentPassword').value;
    
    // Simulate student login
    if (email && password) {
        showNotification('Student login successful!', 'success');
        closeModal();
        // Redirect to student portal
        setTimeout(() => {
            showNotification('Student portal feature coming soon!', 'info');
        }, 1000);
    } else {
        showNotification('Please fill in all fields!', 'error');
    }
}

function handleTrainerLogin(e) {
    e.preventDefault();
    const email = document.getElementById('trainerEmail').value;
    const password = document.getElementById('trainerPassword').value;
    
    // Simulate trainer login
    if (email === 'trainer@elgontechhub.com' && password === 'trainer123') {
        showNotification('Trainer login successful!', 'success');
        closeModal();
        // Redirect to trainer portal
        setTimeout(() => {
            showNotification('Trainer portal feature coming soon!', 'info');
        }, 1000);
    } else {
        showNotification('Invalid trainer credentials!', 'error');
    }
}

// Enhanced Modal System
function openModal(type, data) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'dynamicModal';
    
    let content = '';
    
    if (type === 'eventDetails') {
        content = `
            <div class="modal-content event-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>${data.title}</h2>
                <div class="event-modal-info">
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">Date:</span>
                            <span class="value">${data.date}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Time:</span>
                            <span class="value">${data.time}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Location:</span>
                            <span class="value">${data.location}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Max Participants:</span>
                            <span class="value">${data.maxParticipants}</span>
                        </div>
                    </div>
                </div>
                <div class="event-description">
                    <h3>Event Description</h3>
                    <p>${data.description}</p>
                </div>
                <div class="event-agenda">
                    <h3>Agenda</h3>
                    <ul>
                        ${data.agenda.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="event-requirements">
                    <h3>Requirements</h3>
                    <p>${data.requirements}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="registerEvent('${(data.id) ? data.id : data.title.toLowerCase().replace(/\s+/g, '-')}')">Register Now</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        `;
    } else if (type === 'eventRegister') {
        content = `
            <div class="modal-content event-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>Register for ${data.title}</h2>
                <p><strong>Date:</strong> ${data.date} &nbsp; <strong>Time:</strong> ${data.time}</p>
                <p><strong>Location:</strong> ${data.location}</p>
                <form id="eventRegistrationForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="eventName">Full Name *</label>
                            <input type="text" id="eventName" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="eventEmail">Email *</label>
                            <input type="email" id="eventEmail" name="email" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="eventPhone">Phone *</label>
                            <input type="tel" id="eventPhone" name="phone" required>
                        </div>
                        <div class="form-group">
                            <label for="eventNotes">Notes (optional)</label>
                            <input type="text" id="eventNotes" name="notes" placeholder="Team name, special needs, etc.">
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button type="submit" class="btn btn-primary">Confirm Registration</button>
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    </div>
                </form>
            </div>
        `;
    } else if (type === 'jobDetails') {
        content = `
            <div class="modal-content job-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>${data.title}</h2>
                <div class="job-modal-info">
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">Company:</span>
                            <span class="value">${data.company}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Location:</span>
                            <span class="value">${data.location}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Salary:</span>
                            <span class="value">${data.salary}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">Type:</span>
                            <span class="value">${data.type}</span>
                        </div>
                    </div>
                </div>
                <div class="job-description">
                    <h3>Job Description</h3>
                    <p>${data.description}</p>
                </div>
                <div class="job-requirements">
                    <h3>Requirements</h3>
                    <ul>
                        ${data.requirements.map(req => `<li>${req}</li>`).join('')}
                    </ul>
                </div>
                <div class="job-benefits">
                    <h3>Benefits</h3>
                    <ul>
                        ${data.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="applyJob('${data.title.toLowerCase().replace(/\s+/g, '-')}')">Apply Now</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        `;
    }
    
    modal.innerHTML = content;
    document.body.appendChild(modal);
    modal.style.display = 'flex';

    // Bind event registration form submission if present
    const eventForm = document.getElementById('eventRegistrationForm');
    if (eventForm) {
        eventForm.addEventListener('submit', (e) => submitEventRegistration(e, data));
    }
}

function submitEventRegistration(event, eventData) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        notes: formData.get('notes'),
        eventId: (eventData && eventData.id) || 'unknown'
    };

    // Basic validation
    if (!data.name || !data.email || !isValidEmail(data.email) || !data.phone) {
        showNotification('Please provide valid name, email, and phone.', 'error');
        return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }

    // Simulate API
    setTimeout(() => {
        showNotification('You are registered for ' + (eventData?.title || 'the event') + '!', 'success');
        closeModal();
    }, 1500);
}

// Keyboard navigation
function handleKeyboardNavigation(event) {
    // ESC key closes modals
    if (event.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="flex"]');
        if (openModal) {
            openModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // Enter key activates focused elements
    if (event.key === 'Enter' && event.target.classList.contains('service-card')) {
        event.target.click();
    }
}

// Service details modal
function showServiceDetails(serviceName) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('serviceModal')">&times;</span>
            <h2>${serviceName}</h2>
            <p>Get detailed information about our ${serviceName.toLowerCase()} services.</p>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="openContactForm('${serviceName}')">Get Quote</button>
                <button class="btn btn-secondary" onclick="closeModal('serviceModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'serviceModal';
    document.body.appendChild(modal);
    openModal('serviceModal');
}

// Open contact form with pre-filled service
function openContactForm(service) {
    closeModal('serviceModal');
    scrollToSection('contact');
    
    // Pre-fill the subject field
    const subjectField = document.querySelector('input[name="subject"]');
    if (subjectField) {
        subjectField.value = `Inquiry about ${service}`;
    }
}

// News functionality
function initializeNewsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Filter news items
            const filter = btn.getAttribute('data-filter');
            filterNewsItems(filter);
        });
    });
}

function filterNewsItems(filter) {
    const newsItems = document.querySelectorAll('.news-item');
    
    newsItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            item.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            item.style.display = 'none';
        }
    });
}

function openNewsModal(newsId) {
    const newsData = getNewsData(newsId);
    if (!newsData) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal news-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('newsModal')">&times;</span>
            <div class="news-meta">
                <span class="news-date"><i class="fas fa-calendar"></i> ${newsData.date}</span>
                <span class="news-category">${newsData.category}</span>
            </div>
            <h2>${newsData.title}</h2>
            <div class="news-content">
                ${newsData.content}
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="scrollToSection('contact')">Get In Touch</button>
                <button class="btn btn-secondary" onclick="closeModal('newsModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'newsModal';
    document.body.appendChild(modal);
    openModal('newsModal');
}

function getNewsData(newsId) {
    const newsDatabase = {
        'webdev-bootcamp': {
            title: 'Advanced Web Development Bootcamp Launched',
            date: 'March 15, 2024',
            category: 'Programs',
            content: `
                <p>We're thrilled to announce the launch of our most comprehensive web development program yet! This intensive 12-week bootcamp is designed for aspiring developers who want to master modern web technologies.</p>
                
                <h4>What You'll Learn:</h4>
                <ul>
                    <li>Advanced React.js with hooks and context</li>
                    <li>Node.js and Express.js for backend development</li>
                    <li>Database design with MongoDB and PostgreSQL</li>
                    <li>Modern deployment with Docker and AWS</li>
                    <li>Testing strategies and CI/CD pipelines</li>
                </ul>
                
                <p>The program includes hands-on projects, mentorship from industry professionals, and career placement assistance. Limited seats available!</p>
                
                <h4>Program Details:</h4>
                <ul>
                    <li>Duration: 12 weeks (full-time)</li>
                    <li>Schedule: Monday-Friday, 9 AM - 5 PM</li>
                    <li>Prerequisites: Basic programming knowledge</li>
                    <li>Cost: KES 150,000 (payment plans available)</li>
                </ul>
            `
        },
        'sarah-success': {
            title: 'Student Success: Sarah Lands Dream Job at Tech Startup',
            date: 'March 10, 2024',
            category: 'Achievements',
            content: `
                <p>We're incredibly proud to share Sarah Mwangi's success story! After completing our web development program, Sarah has secured a position as a full-stack developer at TechNairobi, one of the leading tech startups in the region.</p>
                
                <p>"The program at Elgon Tech Hub completely transformed my career path," says Sarah. "From having no coding experience to landing my dream job in just 6 months - it's been an incredible journey."</p>
                
                <h4>Sarah's Journey:</h4>
                <ul>
                    <li>Started with zero programming knowledge</li>
                    <li>Completed our 6-month web development program</li>
                    <li>Built 5 portfolio projects during the course</li>
                    <li>Secured internship at local startup</li>
                    <li>Landed full-time position at TechNairobi</li>
                </ul>
                
                <p>Sarah's success demonstrates the quality of our programs and the real-world skills our students acquire. We're committed to providing the same level of support to all our students.</p>
            `
        },
        'industry-growth': {
            title: 'Tech Industry Growth in East Africa: Opportunities for Developers',
            date: 'March 8, 2024',
            category: 'Industry',
            content: `
                <p>The tech industry in East Africa is experiencing unprecedented growth, creating numerous opportunities for skilled developers and tech professionals.</p>
                
                <h4>Key Growth Areas:</h4>
                <ul>
                    <li><strong>Fintech:</strong> Mobile money and digital banking solutions</li>
                    <li><strong>Agritech:</strong> Technology solutions for agriculture</li>
                    <li><strong>E-commerce:</strong> Online retail and marketplace platforms</li>
                    <li><strong>Healthtech:</strong> Digital health and telemedicine</li>
                    <li><strong>Edtech:</strong> Online learning and educational technology</li>
                </ul>
                
                <p>Our programs are specifically designed to prepare students for these emerging opportunities. We focus on practical skills that are in high demand in the current job market.</p>
                
                <h4>Market Statistics:</h4>
                <ul>
                    <li>Tech sector growing at 25% annually</li>
                    <li>Over 10,000 new tech jobs created in 2023</li>
                    <li>Average developer salary: KES 200,000 - 500,000</li>
                    <li>Remote work opportunities increasing</li>
                </ul>
            `
        },
        'ai-meetup': {
            title: 'Tech Meetup: AI and Machine Learning in Business',
            date: 'March 5, 2024',
            category: 'Events',
            content: `
                <p>Join us for an exciting evening of networking and learning about the practical applications of AI and Machine Learning in business.</p>
                
                <h4>Event Details:</h4>
                <ul>
                    <li><strong>Date:</strong> March 25, 2024</li>
                    <li><strong>Time:</strong> 6:00 PM - 9:00 PM</li>
                    <li><strong>Location:</strong> Elgon Tech Hub, Mbale</li>
                    <li><strong>Cost:</strong> Free (registration required)</li>
                </ul>
                
                <h4>Guest Speakers:</h4>
                <ul>
                    <li>Dr. James Kiprotich - AI Research Lead, Safaricom</li>
                    <li>Mary Wanjiku - ML Engineer, Microsoft</li>
                    <li>Peter Kimani - Data Scientist, Google</li>
                </ul>
                
                <h4>Topics Covered:</h4>
                <ul>
                    <li>AI applications in healthcare</li>
                    <li>Machine learning in financial services</li>
                    <li>Natural language processing for African languages</li>
                    <li>Ethical AI and responsible development</li>
                </ul>
                
                <p>This is a great opportunity to network with industry professionals and learn about cutting-edge AI applications in the East African market.</p>
                
                <div class="ai-chart-section">
                    <h4>AI Market Analytics</h4>
                    <p>View detailed analytics and market trends for AI adoption in East Africa:</p>
                    <button class="btn btn-primary" onclick="showAIChart()">
                        <i class="fas fa-chart-line"></i> View AI Analytics Chart
                    </button>
                </div>
            `
        },
        'design-masterclass': {
            title: 'Graphic Design Masterclass Series Begins',
            date: 'March 3, 2024',
            category: 'Programs',
            content: `
                <p>Our comprehensive graphic design program has been enhanced with advanced modules covering UI/UX design, brand identity, and digital marketing materials.</p>
                
                <h4>New Modules Include:</h4>
                <ul>
                    <li>Advanced Adobe Creative Suite techniques</li>
                    <li>UI/UX design principles and prototyping</li>
                    <li>Brand identity and logo design</li>
                    <li>Digital marketing materials</li>
                    <li>Print design and production</li>
                </ul>
                
                <p>The masterclass series is designed for both beginners and experienced designers looking to enhance their skills and stay current with industry trends.</p>
                
                <h4>Program Structure:</h4>
                <ul>
                    <li>Duration: 8 weeks (part-time)</li>
                    <li>Schedule: Saturdays, 9 AM - 4 PM</li>
                    <li>Hands-on projects and portfolio development</li>
                    <li>Industry mentorship and feedback</li>
                </ul>
            `
        },
        'excellence-award': {
            title: 'Elgon Tech Hub Wins Regional Education Excellence Award',
            date: 'March 1, 2024',
            category: 'Achievements',
            content: `
                <p>We're honored to announce that Elgon Tech Hub has been recognized with the Regional Education Excellence Award for our outstanding contribution to technology education in East Africa.</p>
                
                <p>The award recognizes our commitment to providing quality tech education and our impact on the local community through skills development and job creation.</p>
                
                <h4>Award Criteria Met:</h4>
                <ul>
                    <li>Student success rate: 95% job placement</li>
                    <li>Community impact: 500+ students trained</li>
                    <li>Industry partnerships: 20+ company collaborations</li>
                    <li>Innovation in education delivery</li>
                </ul>
                
                <p>This recognition motivates us to continue our mission of empowering the next generation of tech professionals in East Africa.</p>
                
                <h4>Our Commitment:</h4>
                <p>We remain committed to providing world-class technology education that prepares students for the digital economy while contributing to the growth of the tech ecosystem in our region.</p>
            `
        }
    };
    
    return newsDatabase[newsId];
}

function loadMoreNews() {
    // Simulate loading more news
    showNotification('Loading more news articles...', 'info');
    
    setTimeout(() => {
        showNotification('No more news articles available at the moment. Check back later!', 'info');
    }, 1500);
}

// Registration form handler
function handleRegistrationForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        program: formData.get('program'),
        experience: formData.get('experience'),
        schedule: formData.get('schedule'),
        goals: formData.get('goals'),
        hearAbout: formData.get('hearAbout'),
        newsletter: formData.get('newsletter') === 'on',
        terms: formData.get('terms') === 'on'
    };
    
    // Validate form data
    if (!validateRegistrationForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Registration submitted successfully! We\'ll contact you within 24 hours with program details.', 'success');
        form.reset();
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }, 3000);
}

// Registration form validation
function validateRegistrationForm(data) {
    const errors = [];
    
    if (!data.firstName || data.firstName.trim().length < 2) {
        errors.push('First name must be at least 2 characters long');
    }
    
    if (!data.lastName || data.lastName.trim().length < 2) {
        errors.push('Last name must be at least 2 characters long');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.phone || data.phone.trim().length < 10) {
        errors.push('Please enter a valid phone number');
    }
    
    if (!data.program) {
        errors.push('Please select a program');
    }
    
    if (!data.experience) {
        errors.push('Please select your experience level');
    }
    
    if (!data.terms) {
        errors.push('You must agree to the terms and conditions');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

// Terms and Privacy modals
function openTermsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('termsModal')">&times;</span>
            <h2>Terms and Conditions</h2>
            <div class="modal-content-text">
                <h3>1. Program Registration</h3>
                <p>By registering for our programs, you agree to attend all scheduled classes and complete required assignments.</p>
                
                <h3>2. Payment Terms</h3>
                <p>Payment is due before the start of each program. We offer flexible payment plans for eligible students.</p>
                
                <h3>3. Attendance Policy</h3>
                <p>Students must maintain at least 80% attendance to be eligible for certificates.</p>
                
                <h3>4. Code of Conduct</h3>
                <p>All students must adhere to our code of conduct and maintain a respectful learning environment.</p>
                
                <h3>5. Refund Policy</h3>
                <p>Refunds are available within the first week of the program, subject to administrative fees.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="closeModal('termsModal')">I Understand</button>
            </div>
        </div>
    `;
    modal.id = 'termsModal';
    document.body.appendChild(modal);
    openModal('termsModal');
}

function openPrivacyModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('privacyModal')">&times;</span>
            <h2>Privacy Policy</h2>
            <div class="modal-content-text">
                <h3>1. Information Collection</h3>
                <p>We collect personal information including name, email, phone number, and educational background for program registration and communication purposes.</p>
                
                <h3>2. Data Usage</h3>
                <p>Your information is used to provide educational services, send program updates, and improve our offerings.</p>
                
                <h3>3. Data Protection</h3>
                <p>We implement appropriate security measures to protect your personal information from unauthorized access.</p>
                
                <h3>4. Third-Party Sharing</h3>
                <p>We do not sell or share your personal information with third parties without your explicit consent.</p>
                
                <h3>5. Your Rights</h3>
                <p>You have the right to access, update, or delete your personal information at any time.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="closeModal('privacyModal')">I Understand</button>
            </div>
        </div>
    `;
    modal.id = 'privacyModal';
    document.body.appendChild(modal);
    openModal('privacyModal');
}

// Add parallax effect to floating elements
function updateParallax() {
    const scrolled = window.pageYOffset;
    const elements = document.querySelectorAll('.element');
    
    elements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
}

window.addEventListener('scroll', updateParallax);

// Add intersection observer for better performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.service-card, .feature, .portfolio-item, .contact-item');
    elementsToAnimate.forEach(el => observer.observe(el));
});

// Add smooth reveal animation for sections
function revealSections() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionVisible = 150;
        
        if (sectionTop < window.innerHeight - sectionVisible) {
            section.classList.add('revealed');
        }
    });
}

window.addEventListener('scroll', revealSections);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add mobile menu functionality
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const navToggle = document.querySelector('.nav-toggle');
    
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const navLinks = document.querySelector('.nav-links');
    const navToggle = document.querySelector('.nav-toggle');
    
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Add scroll to top functionality
function addScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--gradient);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.transform = 'translateY(0)';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.transform = 'translateY(20px)';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
document.addEventListener('DOMContentLoaded', addScrollToTop);

// Add active navigation highlighting
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Add CSS for active navigation
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: var(--primary-color);
    }
    
    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: 0 0 15px 15px;
        padding: 1rem;
        gap: 1rem;
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .scroll-to-top:hover {
        transform: translateY(-2px) scale(1.1);
        box-shadow: 0 10px 25px rgba(37, 99, 235, 0.4);
    }
`;
document.head.appendChild(style);

// Job Board Functions
function initializeJobBoard() {
    // Initialize job filter buttons
    const filterButtons = document.querySelectorAll('.jobs-filter .filter-btn');
    const jobCards = document.querySelectorAll('.job-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter job cards
            jobCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-type') === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Job Application Functions
function applyJob(jobId) {
    console.log('Applying for job:', jobId);
    
    // Show application modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Apply for Job</h3>
                <button class="modal-close" onclick="closeModal(this)">&times;</button>
            </div>
            <div class="modal-body">
                <form id="jobApplicationForm" onsubmit="submitJobApplication(event, '${jobId}')">
                    <div class="form-group">
                        <label for="applicantName">Full Name *</label>
                        <input type="text" id="applicantName" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="applicantEmail">Email *</label>
                        <input type="email" id="applicantEmail" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="applicantPhone">Phone Number</label>
                        <input type="tel" id="applicantPhone" name="phone">
                    </div>
                    <div class="form-group">
                        <label for="applicantExperience">Years of Experience</label>
                        <select id="applicantExperience" name="experience">
                            <option value="0-1">0-1 years</option>
                            <option value="1-3">1-3 years</option>
                            <option value="3-5">3-5 years</option>
                            <option value="5+">5+ years</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="applicantResume">Resume/CV (URL)</label>
                        <input type="url" id="applicantResume" name="resume" placeholder="https://...">
                    </div>
                    <div class="form-group">
                        <label for="applicantCover">Cover Letter</label>
                        <textarea id="applicantCover" name="cover" rows="4" placeholder="Tell us why you're interested in this position..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" onclick="closeModal(this.closest('.modal'))">Cancel</button>
                        <button type="submit" class="btn btn-primary">Submit Application</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Add animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

function viewJobDetails(jobId) {
    console.log('Viewing job details:', jobId);
    
    // Job details data
    const jobDetails = {
        'frontend-dev': {
            title: 'Frontend Developer',
            company: 'TechNairobi Ltd',
            type: 'Full-time',
            location: 'Nairobi, Kenya',
            salary: 'KSh 80,000 - 120,000',
            description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user-facing web applications using modern JavaScript frameworks.',
            requirements: [
                '3+ years of experience in frontend development',
                'Proficiency in React.js, Vue.js, or Angular',
                'Strong knowledge of HTML5, CSS3, and JavaScript ES6+',
                'Experience with responsive design and mobile-first approach',
                'Familiarity with version control systems (Git)',
                'Experience with RESTful APIs and AJAX'
            ],
            responsibilities: [
                'Develop and maintain user-facing web applications',
                'Collaborate with designers and backend developers',
                'Optimize applications for maximum speed and scalability',
                'Ensure cross-browser compatibility',
                'Write clean, maintainable, and efficient code'
            ],
            benefits: [
                'Competitive salary and benefits package',
                'Flexible working hours',
                'Professional development opportunities',
                'Health insurance coverage',
                'Team building activities'
            ]
        },
        'web-intern': {
            title: 'Web Development Intern',
            company: 'StartupHub Kenya',
            type: 'Internship',
            location: 'Remote',
            salary: 'KSh 15,000 - 25,000',
            description: 'Join our internship program and gain hands-on experience in web development. Perfect for students and recent graduates looking to start their tech career.',
            requirements: [
                'Basic knowledge of HTML, CSS, and JavaScript',
                'Currently enrolled in or recently graduated from a computer science program',
                'Eagerness to learn and grow',
                'Good communication skills',
                'Portfolio of projects (preferred)'
            ],
            responsibilities: [
                'Assist in developing web applications',
                'Learn and apply modern web development practices',
                'Collaborate with the development team',
                'Participate in code reviews and team meetings',
                'Complete assigned projects and tasks'
            ],
            benefits: [
                'Mentorship from senior developers',
                'Real-world project experience',
                'Certificate of completion',
                'Potential for full-time employment',
                'Networking opportunities'
            ]
        },
        'graphic-designer': {
            title: 'Graphic Designer',
            company: 'Creative Agency Ltd',
            type: 'Part-time',
            location: 'Nairobi, Kenya',
            salary: 'KSh 25,000/month',
            description: 'We are looking for a creative Graphic Designer to join our team. You will be responsible for creating visual designs for our clients\' brands and marketing materials.',
            requirements: [
                '2+ years of experience in graphic design',
                'Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
                'Experience with Figma or similar design tools',
                'Strong portfolio showcasing creative work',
                'Understanding of brand guidelines and design principles',
                'Good communication and collaboration skills'
            ],
            responsibilities: [
                'Create visual designs for marketing materials',
                'Develop brand identities and guidelines',
                'Design social media graphics and content',
                'Collaborate with clients and team members',
                'Ensure designs meet brand standards and requirements'
            ],
            benefits: [
                'Flexible working hours',
                'Creative and collaborative work environment',
                'Opportunity to work with diverse clients',
                'Professional development opportunities',
                'Competitive compensation'
            ]
        },
        'backend-dev': {
            title: 'Backend Developer',
            company: 'TechCorp Africa',
            type: 'Remote',
            location: 'Remote',
            salary: 'KSh 100,000 - 150,000',
            description: 'We are seeking an experienced Backend Developer to join our remote team. You will be responsible for building scalable backend systems and APIs for our growing platform.',
            requirements: [
                '3+ years of experience in backend development',
                'Proficiency in Node.js, Python, or similar backend technologies',
                'Experience with databases (MongoDB, PostgreSQL, MySQL)',
                'Knowledge of RESTful API design and development',
                'Experience with cloud platforms (AWS, Azure, GCP)',
                'Understanding of microservices architecture'
            ],
            responsibilities: [
                'Design and develop scalable backend systems',
                'Build and maintain RESTful APIs',
                'Optimize database performance and queries',
                'Implement security best practices',
                'Collaborate with frontend developers and DevOps team',
                'Write clean, maintainable, and well-documented code'
            ],
            benefits: [
                'Fully remote work environment',
                'Competitive salary and benefits',
                'Flexible working hours',
                'Professional development budget',
                'Health insurance coverage',
                'Team building activities and retreats'
            ]
        }
    };
    
    const job = jobDetails[jobId];
    if (!job) {
        showNotification('Job details not found', 'error');
        return;
    }
    
    // Show job details modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content job-details-modal">
            <div class="modal-header">
                <h3>${job.title}</h3>
                <button class="modal-close" onclick="closeModal(this)">&times;</button>
            </div>
            <div class="modal-body">
                <div class="job-info">
                    <div class="job-meta">
                        <div class="meta-item">
                            <i class="fas fa-building"></i>
                            <span>${job.company}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-briefcase"></i>
                            <span>${job.type}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${job.location}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-money-bill-wave"></i>
                            <span>${job.salary}</span>
                        </div>
                    </div>
                    
                    <div class="job-section">
                        <h4>Job Description</h4>
                        <p>${job.description}</p>
                    </div>
                    
                    <div class="job-section">
                        <h4>Requirements</h4>
                        <ul>
                            ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="job-section">
                        <h4>Responsibilities</h4>
                        <ul>
                            ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="job-section">
                        <h4>Benefits</h4>
                        <ul>
                            ${job.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="btn btn-outline" onclick="closeModal(this.closest('.modal'))">Close</button>
                    <button class="btn btn-primary" onclick="applyJob('${jobId}'); closeModal(this.closest('.modal'))">Apply Now</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Add animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

function submitJobApplication(event, jobId) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const applicationData = Object.fromEntries(formData.entries());
    
    // Add job ID to application data
    applicationData.jobId = jobId;
    applicationData.timestamp = new Date().toISOString();
    
    console.log('Job application submitted:', applicationData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Close modal
        closeModal(form.closest('.modal'));
        
        // Show success message
        showNotification('Application submitted successfully! We will contact you soon.', 'success');
        
        // Reset form
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function closeModal(modal) {
    if (typeof modal === 'object' && modal.closest) {
        modal = modal.closest('.modal');
    }
    
    if (modal) {
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        modal.style.opacity = '0';
        
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

 
 / /   D o n a t i o n   M o d a l   F u n c t i o n 
 f u n c t i o n   o p e n D o n a t i o n M o d a l ( )   { 
         c o n s t   m o d a l   =   d o c u m e n t . c r e a t e E l e m e n t ( ' d i v ' ) ; 
         m o d a l . c l a s s N a m e   =   ' m o d a l   d o n a t i o n - m o d a l ' ; 
         m o d a l . i n n e r H T M L   =   \ 
                 < d i v   c l a s s = \ 
 
 m o d a l - c o n t e n t 
 
 d o n a t i o n - c o n t e n t \ > 
                         < s p a n   c l a s s = \ c l o s e \   o n c l i c k = \ c l o s e M o d a l 
 
 d o n a t i o n M o d a l 
 
 \ > & t i m e s ; < / s p a n > 
                         < d i v   c l a s s = \ d o n a t i o n - h e a d e r \ > 
                                 < i   c l a s s = \ f a s 
 
 f a - h e a r t 
 
 d o n a t i o n - i c o n \ > < / i > 
                                 < h 2 > S u p p o r t   E l g o n   T e c h   H u b < / h 2 > 
                                 < p > H e l p   u s   c o n t i n u e   p r o v i d i n g   q u a l i t y   t e c h   e d u c a t i o n   a n d   t r a i n i n g   t o   t h e   W e s t e r n   r e g i o n   c o m m u n i t y . < / p > 
                         < / d i v > 
                         < d i v   c l a s s = \ d o n a t i o n - o p t i o n s \ > 
                                 < d i v   c l a s s = \ d o n a t i o n - a m o u n t s \ > 
                                         < h 3 > C h o o s e   A m o u n t < / h 3 > 
                                         < d i v   c l a s s = \ a m o u n t - g r i d \ > 
                                                 < b u t t o n   c l a s s = \ a m o u n t - b t n \   o n c l i c k = \ s e l e c t A m o u n t 
 
 1 0 
 
 \ > < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ a m o u n t - b t n \   o n c l i c k = \ s e l e c t A m o u n t 
 
 2 5 
 
 \ > < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ a m o u n t - b t n \   o n c l i c k = \ s e l e c t A m o u n t 
 
 5 0 
 
 \ > < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ a m o u n t - b t n \   o n c l i c k = \ s e l e c t A m o u n t 
 
 1 0 0 
 
 \ > < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ a m o u n t - b t n \   o n c l i c k = \ s e l e c t A m o u n t 
 
 2 5 0 
 
 \ > < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ a m o u n t - b t n \   o n c l i c k = \ s e l e c t A m o u n t 
 
 5 0 0 
 
 \ > < / b u t t o n > 
                                         < / d i v > 
                                         < d i v   c l a s s = \ c u s t o m - a m o u n t \ > 
                                                 < l a b e l   f o r = \ c u s t o m A m o u n t \ > C u s t o m   A m o u n t : < / l a b e l > 
                                                 < i n p u t   t y p e = \ n u m b e r \   i d = \ c u s t o m A m o u n t \   p l a c e h o l d e r = \ E n t e r 
 
 a m o u n t \   m i n = \ 1 \ > 
                                         < / d i v > 
                                 < / d i v > 
                                 < d i v   c l a s s = \ d o n a t i o n - m e t h o d s \ > 
                                         < h 3 > P a y m e n t   M e t h o d s < / h 3 > 
                                         < d i v   c l a s s = \ p a y m e n t - o p t i o n s \ > 
                                                 < b u t t o n   c l a s s = \ p a y m e n t - b t n \   o n c l i c k = \ p r o c e s s D o n a t i o n 
 
 p a y p a l 
 
 \ > 
                                                         < i   c l a s s = \ f a b 
 
 f a - p a y p a l \ > < / i >   P a y P a l 
                                                 < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ p a y m e n t - b t n \   o n c l i c k = \ p r o c e s s D o n a t i o n 
 
 s t r i p e 
 
 \ > 
                                                         < i   c l a s s = \ f a b 
 
 f a - c c - s t r i p e \ > < / i >   C r e d i t   C a r d 
                                                 < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ p a y m e n t - b t n \   o n c l i c k = \ p r o c e s s D o n a t i o n 
 
 c r y p t o 
 
 \ > 
                                                         < i   c l a s s = \ f a b 
 
 f a - b i t c o i n \ > < / i >   C r y p t o c u r r e n c y 
                                                 < / b u t t o n > 
                                                 < b u t t o n   c l a s s = \ p a y m e n t - b t n \   o n c l i c k = \ p r o c e s s D o n a t i o n 
 
 m o b i l e 
 
 \ > 
                                                         < i   c l a s s = \ f a s 
 
 f a - m o b i l e - a l t \ > < / i >   M o b i l e   M o n e y 
                                                 < / b u t t o n > 
                                         < / d i v > 
                                 < / d i v > 
                         < / d i v > 
                         < d i v   c l a s s = \ d o n a t i o n - f o o t e r \ > 
                                 < p > < i   c l a s s = \ f a s 
 
 f a - s h i e l d - a l t \ > < / i >   Y o u r   d o n a t i o n   i s   s e c u r e   a n d   w i l l   d i r e c t l y   s u p p o r t   o u r   e d u c a t i o n a l   p r o g r a m s . < / p > 
                         < / d i v > 
                 < / d i v > 
         \ ; 
         
         m o d a l . i d   =   ' d o n a t i o n M o d a l ' ; 
         d o c u m e n t . b o d y . a p p e n d C h i l d ( m o d a l ) ; 
         o p e n M o d a l ( ' d o n a t i o n M o d a l ' ) ; 
 } 
 
 f u n c t i o n   s e l e c t A m o u n t ( a m o u n t )   { 
         / /   R e m o v e   a c t i v e   c l a s s   f r o m   a l l   a m o u n t   b u t t o n s 
         d o c u m e n t . q u e r y S e l e c t o r A l l ( ' . a m o u n t - b t n ' ) . f o r E a c h ( b t n   = >   b t n . c l a s s L i s t . r e m o v e ( ' a c t i v e ' ) ) ; 
         / /   A d d   a c t i v e   c l a s s   t o   c l i c k e d   b u t t o n 
         e v e n t . t a r g e t . c l a s s L i s t . a d d ( ' a c t i v e ' ) ; 
         / /   S t o r e   s e l e c t e d   a m o u n t 
         w i n d o w . s e l e c t e d D o n a t i o n A m o u n t   =   a m o u n t ; 
         / /   C l e a r   c u s t o m   a m o u n t   i n p u t 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c u s t o m A m o u n t ' ) . v a l u e   =   ' ' ; 
 } 
 
 f u n c t i o n   p r o c e s s D o n a t i o n ( m e t h o d )   { 
         c o n s t   a m o u n t   =   w i n d o w . s e l e c t e d D o n a t i o n A m o u n t   | |   d o c u m e n t . g e t E l e m e n t B y I d ( ' c u s t o m A m o u n t ' ) . v a l u e ; 
         
         i f   ( ! a m o u n t   | |   a m o u n t   <   1 )   { 
                 s h o w N o t i f i c a t i o n ( ' P l e a s e   s e l e c t   o r   e n t e r   a   d o n a t i o n   a m o u n t ' ,   ' e r r o r ' ) ; 
                 r e t u r n ; 
         } 
         
         / /   S h o w   p r o c e s s i n g   m e s s a g e 
         s h o w N o t i f i c a t i o n ( ' P r o c e s s i n g   d o n a t i o n . . . ' ,   ' i n f o ' ) ; 
         
         / /   S i m u l a t e   p a y m e n t   p r o c e s s i n g   ( r e p l a c e   w i t h   a c t u a l   p a y m e n t   i n t e g r a t i o n ) 
         s e t T i m e o u t ( ( )   = >   { 
                 s h o w N o t i f i c a t i o n ( \ T h a n k   y o u   f o r   y o u r   \ } { a m o u n t }   d o n a t i o n !   Y o u r   s u p p o r t   h e l p s   u s   c o n t i n u e   o u r   m i s s i o n . \ ,   ' s u c c e s s ' ) ; 
                 c l o s e M o d a l ( ' d o n a t i o n M o d a l ' ) ; 
                 
                 / /   H e r e   y o u   w o u l d   i n t e g r a t e   w i t h   a c t u a l   p a y m e n t   p r o c e s s o r s   l i k e : 
                 / /   -   P a y P a l   A P I 
                 / /   -   S t r i p e   A P I     
                 / /   -   M o b i l e   M o n e y   A P I s   ( M - P e s a ,   A i r t e l   M o n e y ,   e t c . ) 
                 / /   -   C r y p t o c u r r e n c y   p a y m e n t   p r o c e s s o r s 
         } ,   2 0 0 0 ) ; 
 } 
 
 
 
 / /   A I   C h a r t   F u n c t i o n 
 f u n c t i o n   s h o w A I C h a r t ( )   { 
         c o n s t   m o d a l   =   d o c u m e n t . c r e a t e E l e m e n t ( ' d i v ' ) ; 
         m o d a l . c l a s s N a m e   =   ' m o d a l   a i - c h a r t - m o d a l ' ; 
         m o d a l . i n n e r H T M L   =   \ 
                 < d i v   c l a s s = \  
 m o d a l - c o n t e n t  
 a i - c h a r t - c o n t e n t \ > 
                         < s p a n   c l a s s = \ c l o s e \   o n c l i c k = \ c l o s e M o d a l  
 a i C h a r t M o d a l  
 \ > & t i m e s ; < / s p a n > 
                         < d i v   c l a s s = \ a i - c h a r t - h e a d e r \ > 
                                 < h 2 > < i   c l a s s = \ f a s  
 f a - c h a r t - l i n e \ > < / i >   A I   M a r k e t   A n a l y t i c s   -   E a s t   A f r i c a < / h 2 > 
                                 < p > C o m p r e h e n s i v e   d a t a   o n   A I   a d o p t i o n   a n d   m a r k e t   t r e n d s   i n   t h e   r e g i o n < / p > 
                         < / d i v > 
                         < d i v   c l a s s = \ a i - c h a r t - d a t a \ > 
                                 < d i v   c l a s s = \ c h a r t - s e c t i o n \ > 
                                         < h 3 > A I   A d o p t i o n   b y   I n d u s t r y < / h 3 > 
                                         < d i v   c l a s s = \ c h a r t - b a r s \ > 
                                                 < d i v   c l a s s = \ c h a r t - b a r \ > 
                                                         < s p a n   c l a s s = \ b a r - l a b e l \ > H e a l t h c a r e < / s p a n > 
                                                         < d i v   c l a s s = \ b a r - c o n t a i n e r \ > 
                                                                 < d i v   c l a s s = \ b a r - f i l l \   s t y l e = \ w i d t h :  
 8 5 % \ > < / d i v > 
                                                                 < s p a n   c l a s s = \ b a r - v a l u e \ > 8 5 % < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ c h a r t - b a r \ > 
                                                         < s p a n   c l a s s = \ b a r - l a b e l \ > F i n a n c e < / s p a n > 
                                                         < d i v   c l a s s = \ b a r - c o n t a i n e r \ > 
                                                                 < d i v   c l a s s = \ b a r - f i l l \   s t y l e = \ w i d t h :  
 9 2 % \ > < / d i v > 
                                                                 < s p a n   c l a s s = \ b a r - v a l u e \ > 9 2 % < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ c h a r t - b a r \ > 
                                                         < s p a n   c l a s s = \ b a r - l a b e l \ > A g r i c u l t u r e < / s p a n > 
                                                         < d i v   c l a s s = \ b a r - c o n t a i n e r \ > 
                                                                 < d i v   c l a s s = \ b a r - f i l l \   s t y l e = \ w i d t h :  
 7 8 % \ > < / d i v > 
                                                                 < s p a n   c l a s s = \ b a r - v a l u e \ > 7 8 % < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ c h a r t - b a r \ > 
                                                         < s p a n   c l a s s = \ b a r - l a b e l \ > E d u c a t i o n < / s p a n > 
                                                         < d i v   c l a s s = \ b a r - c o n t a i n e r \ > 
                                                                 < d i v   c l a s s = \ b a r - f i l l \   s t y l e = \ w i d t h :  
 6 5 % \ > < / d i v > 
                                                                 < s p a n   c l a s s = \ b a r - v a l u e \ > 6 5 % < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ c h a r t - b a r \ > 
                                                         < s p a n   c l a s s = \ b a r - l a b e l \ > M a n u f a c t u r i n g < / s p a n > 
                                                         < d i v   c l a s s = \ b a r - c o n t a i n e r \ > 
                                                                 < d i v   c l a s s = \ b a r - f i l l \   s t y l e = \ w i d t h :  
 7 1 % \ > < / d i v > 
                                                                 < s p a n   c l a s s = \ b a r - v a l u e \ > 7 1 % < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                         < / d i v > 
                                 < / d i v > 
                                 
                                 < d i v   c l a s s = \ c h a r t - s e c t i o n \ > 
                                         < h 3 > A I   I n v e s t m e n t   T r e n d s   ( 2 0 2 0 - 2 0 2 4 ) < / h 3 > 
                                         < d i v   c l a s s = \ i n v e s t m e n t - c h a r t \ > 
                                                 < d i v   c l a s s = \ i n v e s t m e n t - y e a r \ > 
                                                         < s p a n   c l a s s = \ y e a r \ > 2 0 2 0 < / s p a n > 
                                                         < d i v   c l a s s = \ i n v e s t m e n t - b a r \   s t y l e = \ h e i g h t :  
 4 0 % \ > 
                                                                 < s p a n   c l a s s = \ a m o u n t \ > . 1 M < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n v e s t m e n t - y e a r \ > 
                                                         < s p a n   c l a s s = \ y e a r \ > 2 0 2 1 < / s p a n > 
                                                         < d i v   c l a s s = \ i n v e s t m e n t - b a r \   s t y l e = \ h e i g h t :  
 6 0 % \ > 
                                                                 < s p a n   c l a s s = \ a m o u n t \ > . 8 M < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n v e s t m e n t - y e a r \ > 
                                                         < s p a n   c l a s s = \ y e a r \ > 2 0 2 2 < / s p a n > 
                                                         < d i v   c l a s s = \ i n v e s t m e n t - b a r \   s t y l e = \ h e i g h t :  
 8 0 % \ > 
                                                                 < s p a n   c l a s s = \ a m o u n t \ > . 2 M < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n v e s t m e n t - y e a r \ > 
                                                         < s p a n   c l a s s = \ y e a r \ > 2 0 2 3 < / s p a n > 
                                                         < d i v   c l a s s = \ i n v e s t m e n t - b a r \   s t y l e = \ h e i g h t :  
 9 5 % \ > 
                                                                 < s p a n   c l a s s = \ a m o u n t \ > . 9 M < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n v e s t m e n t - y e a r \ > 
                                                         < s p a n   c l a s s = \ y e a r \ > 2 0 2 4 < / s p a n > 
                                                         < d i v   c l a s s = \ i n v e s t m e n t - b a r \   s t y l e = \ h e i g h t :  
 1 0 0 % \ > 
                                                                 < s p a n   c l a s s = \ a m o u n t \ > . 3 M < / s p a n > 
                                                         < / d i v > 
                                                 < / d i v > 
                                         < / d i v > 
                                 < / d i v > 
                                 
                                 < d i v   c l a s s = \ c h a r t - s e c t i o n \ > 
                                         < h 3 > K e y   I n s i g h t s < / h 3 > 
                                         < d i v   c l a s s = \ i n s i g h t s - g r i d \ > 
                                                 < d i v   c l a s s = \ i n s i g h t - c a r d \ > 
                                                         < i   c l a s s = \ f a s  
 f a - a r r o w - u p \ > < / i > 
                                                         < h 4 > G r o w t h   R a t e < / h 4 > 
                                                         < p > A I   a d o p t i o n   g r o w i n g   a t   3 5 %   a n n u a l l y < / p > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n s i g h t - c a r d \ > 
                                                         < i   c l a s s = \ f a s  
 f a - u s e r s \ > < / i > 
                                                         < h 4 > J o b   C r e a t i o n < / h 4 > 
                                                         < p > 1 5 , 0 0 0 +   n e w   A I   j o b s   c r e a t e d   i n   2 0 2 4 < / p > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n s i g h t - c a r d \ > 
                                                         < i   c l a s s = \ f a s  
 f a - g r a d u a t i o n - c a p \ > < / i > 
                                                         < h 4 > S k i l l s   G a p < / h 4 > 
                                                         < p > 4 5 %   o f   c o m p a n i e s   r e p o r t   A I   s k i l l s   s h o r t a g e < / p > 
                                                 < / d i v > 
                                                 < d i v   c l a s s = \ i n s i g h t - c a r d \ > 
                                                         < i   c l a s s = \ f a s  
 f a - l i g h t b u l b \ > < / i > 
                                                         < h 4 > I n n o v a t i o n < / h 4 > 
                                                         < p > 2 0 0 +   A I   s t a r t u p s   l a u n c h e d   i n   E a s t   A f r i c a < / p > 
                                                 < / d i v > 
                                         < / d i v > 
                                 < / d i v > 
                         < / d i v > 
                 < / d i v > 
         \ ; 
         
         m o d a l . i d   =   ' a i C h a r t M o d a l ' ; 
         d o c u m e n t . b o d y . a p p e n d C h i l d ( m o d a l ) ; 
         o p e n M o d a l ( ' a i C h a r t M o d a l ' ) ; 
 }  
 