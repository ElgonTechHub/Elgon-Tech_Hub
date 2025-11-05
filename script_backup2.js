// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
    setupEventListeners();
    initializeAnimations();
    initializeNewsManagement();
    setupCourseForm();
    setupJobForm();
    
    // Test if functions are available
    console.log('Functions loaded successfully');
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
    initializeCourseFilter();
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

// Core button functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const navLinks = document.querySelector('.nav-links');
        const navToggle = document.querySelector('.nav-toggle');
        if (navLinks && navToggle) {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
}

function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    const errors = validateForm(data);
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    event.target.reset();
}

function handleRegistrationForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    const errors = validateForm(data);
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Registration submitted successfully! We will contact you soon.', 'success');
    event.target.reset();
}

// Form validation function
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name is required and must be at least 2 characters long.');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address.');
    }
    
    if (!data.phone || data.phone.trim().length < 10) {
        errors.push('Phone number is required and must be at least 10 digits.');
    }
    
    return errors;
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
        } else {
            card.style.display = 'none';
        }
    });
}

// Comprehensive Modal System
function openModal(type, data) {
    console.log('openModal called with type:', type, 'data:', data);
    
    // Remove existing modals
    const existingModals = document.querySelectorAll('.modal');
    existingModals.forEach(modal => modal.remove());
    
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
                    <p><strong>Date:</strong> ${data.date}</p>
                    <p><strong>Time:</strong> ${data.time}</p>
                    <p><strong>Location:</strong> ${data.location}</p>
                    <p><strong>Duration:</strong> ${data.duration}</p>
                </div>
                <div class="event-description">
                    <h3>About this Event</h3>
                    <p>${data.description}</p>
                </div>
                <div class="event-features">
                    <h3>What You'll Learn</h3>
                    <ul>
                        ${data.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="registerEvent('${(data.id) ? data.id : data.title.toLowerCase().replace(/\s+/g, '-')}')">Register Now</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        `;
    } else if (type === 'eventRegistration') {
        content = `
            <div class="modal-content event-modal">
                <span class="close" onclick="closeModal()">&times;</span>
                <h2>Register for ${data.title}</h2>
                <p><strong>Date:</strong> ${data.date} &nbsp; <strong>Time:</strong> ${data.time}</p>
                <p><strong>Location:</strong> ${data.location}</p>
                
                <form id="eventRegistrationForm" class="registration-form">
                    <div class="form-group">
                        <label for="eventName">Full Name *</label>
                        <input type="text" id="eventName" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="eventEmail">Email *</label>
                        <input type="email" id="eventEmail" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="eventPhone">Phone Number *</label>
                        <input type="tel" id="eventPhone" name="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="eventExperience">Experience Level</label>
                        <select id="eventExperience" name="experience">
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="eventMessage">Additional Notes</label>
                        <textarea id="eventMessage" name="message" rows="3"></textarea>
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
                    <p><strong>Duration:</strong> ${data.duration}</p>
                    <p><strong>Level:</strong> ${data.level}</p>
                    <p><strong>Price:</strong> ${data.price}</p>
                </div>
                <div class="course-description">
                    <h3>Course Overview</h3>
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
    
    // Add event listener for the form if it's an event registration
    const eventForm = document.getElementById('eventRegistrationForm');
    if (eventForm) {
        eventForm.addEventListener('submit', (e) => submitEventRegistration(e, data));
    }
}

function closeModal(modalId) {
    if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.remove();
        }
    } else {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.remove());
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
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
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
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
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
                setTimeout(type, 100);
            }
        }
        
        type();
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
    
    if (programSelect && programDetails) {
        programSelect.addEventListener('change', function() {
            const selectedProgram = this.value;
            // Update program details based on selection
            // This would typically update content dynamically
        });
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
            
            const filter = button.getAttribute('data-filter');
            
            courseCards.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    card.style.display = 'block';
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
        registrationSection.scrollIntoView({ behavior: 'smooth' });
        programSelect.value = courseId;
        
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
            level: 'Beginner',
            price: 'KSh 15,000',
            description: 'Learn the fundamentals of computer operations, Microsoft Office, and basic computer maintenance.',
            curriculum: [
                'Introduction to Computers',
                'Microsoft Word',
                'Microsoft Excel',
                'Microsoft PowerPoint',
                'Internet and Email',
                'Basic Computer Maintenance'
            ],
            requirements: 'No prior experience required. Basic literacy skills recommended.'
        },
        'web-development-classes': {
            title: 'Web Development Classes',
            duration: '12 weeks',
            level: 'Intermediate',
            price: 'KSh 25,000',
            description: 'Master modern web development with HTML, CSS, JavaScript, and popular frameworks.',
            curriculum: [
                'HTML5 and CSS3',
                'JavaScript Fundamentals',
                'React.js',
                'Node.js',
                'Database Design',
                'Project Development'
            ],
            requirements: 'Basic computer skills. No programming experience required.'
        },
        'graphic-design-classes': {
            title: 'Graphic Design Classes',
            duration: '10 weeks',
            level: 'Beginner',
            price: 'KSh 20,000',
            description: 'Create stunning visual designs using industry-standard tools and techniques.',
            curriculum: [
                'Design Principles',
                'Adobe Photoshop',
                'Adobe Illustrator',
                'Adobe InDesign',
                'Brand Identity Design',
                'Portfolio Development'
            ],
            requirements: 'Creative mindset. No prior design experience required.'
        },
        'printing-services': {
            title: 'Printing Services',
            duration: '6 weeks',
            level: 'Beginner',
            price: 'KSh 12,000',
            description: 'Learn professional printing techniques and equipment operation.',
            curriculum: [
                'Print Technology Basics',
                'Color Management',
                'Print Quality Control',
                'Equipment Operation',
                'Customer Service',
                'Business Operations'
            ],
            requirements: 'No prior experience required.'
        },
        'web-development': {
            title: 'Advanced Web Development',
            duration: '16 weeks',
            level: 'Advanced',
            price: 'KSh 35,000',
            description: 'Comprehensive full-stack development program covering modern technologies.',
            curriculum: [
                'Advanced JavaScript',
                'React.js and Redux',
                'Node.js and Express',
                'MongoDB and SQL',
                'API Development',
                'Deployment and DevOps'
            ],
            requirements: 'Basic programming knowledge or completion of beginner web development course.'
        },
        'mobile-development': {
            title: 'Mobile App Development',
            duration: '14 weeks',
            level: 'Intermediate',
            price: 'KSh 30,000',
            description: 'Build native and cross-platform mobile applications.',
            curriculum: [
                'Mobile Development Fundamentals',
                'React Native',
                'Flutter',
                'iOS Development',
                'Android Development',
                'App Store Deployment'
            ],
            requirements: 'Basic programming knowledge recommended.'
        }
    };
    
    return courses[courseId] || {
        title: 'Course Not Found',
        duration: 'N/A',
        level: 'N/A',
        price: 'N/A',
        description: 'Course details not available.',
        curriculum: [],
        requirements: 'N/A'
    };
}

// News Filtering
function initializeNewsFilter() {
    const filterButtons = document.querySelectorAll('.news-filter .filter-btn');
    const newsItems = document.querySelectorAll('.news-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            newsItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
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
            content: `
                <p>We're excited to announce our new intensive 12-week web development bootcamp covering React, Node.js, and modern deployment practices.</p>
                <h3>What's New:</h3>
                <ul>
                    <li>Advanced React patterns and hooks</li>
                    <li>Server-side rendering with Next.js</li>
                    <li>Microservices architecture</li>
                    <li>Cloud deployment strategies</li>
                    <li>Real-world project experience</li>
                </ul>
                <p>This program is designed for developers who want to take their skills to the next level and build enterprise-grade applications.</p>
            `
        },
        'sarah-success': {
            title: 'Student Success: Sarah Lands Dream Job at Tech Startup',
            content: `
                <p>Former student Sarah Mwangi has secured a position as a full-stack developer at a leading Nairobi tech startup after completing our web development program.</p>
                <h3>Sarah's Journey:</h3>
                <ul>
                    <li>Started as a complete beginner</li>
                    <li>Completed our 12-week web development program</li>
                    <li>Built impressive portfolio projects</li>
                    <li>Landed her dream job within 2 months of graduation</li>
                </ul>
                <p>"The hands-on approach and real-world projects at Elgon Tech Hub prepared me perfectly for the industry," says Sarah.</p>
            `
        },
        'industry-growth': {
            title: 'Tech Industry Growth in East Africa: Opportunities for Developers',
            content: `
                <p>Analysis of the booming tech sector in East Africa and how our programs prepare students for emerging opportunities in fintech, agritech, and e-commerce.</p>
                <h3>Key Statistics:</h3>
                <ul>
                    <li>200+ AI startups launched in East Africa</li>
                    <li>40% growth in tech jobs year-over-year</li>
                    <li>New opportunities in fintech and agritech</li>
                    <li>Remote work opportunities increasing</li>
                </ul>
                <p>Our curriculum is constantly updated to match industry demands and emerging technologies.</p>
            `
        },
        'ai-meetup': {
            title: 'Tech Meetup: AI and Machine Learning in Business',
            content: `
                <p>Join us for an evening of networking and learning about practical applications of AI and ML in business. Guest speakers from leading tech companies will share insights.</p>
                <h3>Event Details:</h3>
                <ul>
                    <li>Date: Every third Thursday of the month</li>
                    <li>Time: 6:00 PM - 8:00 PM</li>
                    <li>Location: Elgon Tech Hub</li>
                    <li>Free admission with registration</li>
                </ul>
                <p>Perfect for developers, entrepreneurs, and anyone interested in AI applications in business.</p>
                <div class="ai-chart-section">
                    <h3>AI Industry Growth Statistics</h3>
                    <button class="btn btn-primary" onclick="openAIChart()">View AI Growth Chart</button>
                </div>
            `
        },
        'design-masterclass': {
            title: 'Graphic Design Masterclass Series Begins',
            content: `
                <p>Our comprehensive graphic design program now includes advanced modules on UI/UX design, brand identity, and digital marketing materials.</p>
                <h3>New Modules Include:</h3>
                <ul>
                    <li>UI/UX Design Principles</li>
                    <li>Brand Identity Development</li>
                    <li>Digital Marketing Materials</li>
                    <li>Motion Graphics Basics</li>
                    <li>Portfolio Development</li>
                </ul>
                <p>Taught by industry professionals with years of experience in design agencies and tech companies.</p>
            `
        },
        'excellence-award': {
            title: 'Elgon Tech Hub Wins Regional Education Excellence Award',
            content: `
                <p>We're proud to announce that Elgon Tech Hub has been recognized for outstanding contribution to technology education in the region.</p>
                <h3>Award Recognition:</h3>
                <ul>
                    <li>Excellence in Technology Education</li>
                    <li>Student Success Rate: 95%</li>
                    <li>Industry Partnership Recognition</li>
                    <li>Community Impact Award</li>
                </ul>
                <p>This award reflects our commitment to providing quality education and preparing students for successful careers in technology.</p>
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
    }, 2000);
}

// Keyboard navigation
function handleKeyboardNavigation(event) {
    // ESC key closes modals
    if (event.key === 'Escape') {
        closeModal();
    }
}

// Service details function
function showServiceDetails(serviceName) {
    showNotification(`Learn more about ${serviceName} - Contact us for detailed information!`, 'info');
}

// Event registration submission
function submitEventRegistration(event, eventData) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    const errors = validateForm(data);
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return;
    }
    
    // Simulate registration
    showNotification(`Successfully registered for ${eventData.title}! We will send you confirmation details.`, 'success');
    closeModal();
}

// Register for events
function registerEvent(eventId) {
    const eventData = {
        title: 'Tech Meetup: AI and Machine Learning',
        date: 'March 15, 2024',
        time: '6:00 PM - 8:00 PM',
        location: 'Elgon Tech Hub',
        duration: '2 hours'
    };
    
    openModal('eventRegistration', eventData);
}

// Initialize program details update
updateProgramDetails();

// Missing functions that are referenced in HTML
function viewEventDetails(eventId) {
    const eventData = getEventDetails(eventId);
    openModal('eventDetails', eventData);
}

function getEventDetails(eventId) {
    const events = {
        'web-dev-workshop': {
            title: 'Web Development Workshop',
            date: 'March 15, 2024',
            time: '9:00 AM - 5:00 PM',
            location: 'Elgon Tech Hub',
            duration: '8 hours',
            description: 'Hands-on workshop covering modern web development techniques, frameworks, and best practices.',
            features: [
                'HTML5 and CSS3 fundamentals',
                'JavaScript ES6+ features',
                'React.js basics',
                'Responsive design principles',
                'Version control with Git',
                'Deployment strategies'
            ],
            id: 'web-dev-workshop'
        },
        'tech-hackathon': {
            title: 'Tech Innovation Hackathon',
            date: 'March 22, 2024',
            time: '8:00 AM - 6:00 PM',
            location: 'Elgon Tech Hub',
            duration: '10 hours',
            description: '24-hour coding competition where teams build innovative solutions to real-world problems.',
            features: [
                'Team formation and networking',
                'Problem statement presentation',
                'Mentorship from industry experts',
                'Development and prototyping',
                'Pitch presentation',
                'Prizes for winning teams'
            ],
            id: 'tech-hackathon'
        },
        'career-meetup': {
            title: 'Tech Career Development Meetup',
            date: 'March 29, 2024',
            time: '6:00 PM - 8:00 PM',
            location: 'Elgon Tech Hub',
            duration: '2 hours',
            description: 'Networking event focused on career development in the tech industry.',
            features: [
                'Industry insights and trends',
                'Career path guidance',
                'Networking opportunities',
                'Resume and portfolio review',
                'Interview preparation tips',
                'Job market analysis'
            ],
            id: 'career-meetup'
        }
    };
    
    return events[eventId] || {
        title: 'Event Not Found',
        date: 'TBD',
        time: 'TBD',
        location: 'TBD',
        duration: 'TBD',
        description: 'Event details not available.',
        features: [],
        id: eventId
    };
}

function openGalleryModal(galleryId) {
    const galleryData = getGalleryData(galleryId);
    if (!galleryData) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal gallery-modal';
    modal.innerHTML = `
        <div class="modal-content gallery-modal-content">
            <span class="close" onclick="closeModal('galleryModal')">&times;</span>
            <h2>${galleryData.title}</h2>
            <div class="gallery-image">
                <img src="${galleryData.image}" alt="${galleryData.title}" class="gallery-modal-img">
            </div>
            <div class="gallery-description">
                <p>${galleryData.description}</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('galleryModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'galleryModal';
    document.body.appendChild(modal);
    openModal('galleryModal');
}

function getGalleryData(galleryId) {
    const galleryDatabase = {
        'training-1': {
            title: 'Web Development Training Session',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            description: 'Students learning modern web development techniques in our state-of-the-art computer lab.'
        },
        'event-1': {
            title: 'Tech Meetup Event',
            image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            description: 'Community members networking and sharing knowledge at our monthly tech meetup.'
        },
        'graduation-1': {
            title: 'Graduation Ceremony',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            description: 'Celebrating our graduates as they complete their technology training programs.'
        },
        'project-1': {
            title: 'Student Projects Showcase',
            image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
            description: 'Students presenting their final projects demonstrating their newly acquired skills.'
        }
    };
    
    return galleryDatabase[galleryId];
}

function applyJob(jobId) {
    const jobData = getJobDetails(jobId);
    if (!jobData) return;
    
    showNotification(`Application for ${jobData.title} submitted successfully! We will contact you soon.`, 'success');
}

function viewJobDetails(jobId) {
    const jobData = getJobDetails(jobId);
    if (!jobData) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal job-modal';
    modal.innerHTML = `
        <div class="modal-content job-modal-content">
            <span class="close" onclick="closeModal('jobModal')">&times;</span>
            <h2>${jobData.title}</h2>
            <div class="job-details">
                <p><strong>Company:</strong> ${jobData.company}</p>
                <p><strong>Location:</strong> ${jobData.location}</p>
                <p><strong>Type:</strong> ${jobData.type}</p>
                <p><strong>Salary:</strong> ${jobData.salary}</p>
            </div>
            <div class="job-description">
                <h3>Job Description</h3>
                <p>${jobData.description}</p>
            </div>
            <div class="job-requirements">
                <h3>Requirements</h3>
                <ul>
                    ${jobData.requirements.map(req => `<li>${req}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="applyJob('${jobId}')">Apply Now</button>
                <button class="btn btn-secondary" onclick="closeModal('jobModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'jobModal';
    document.body.appendChild(modal);
    openModal('jobModal');
}

function getJobDetails(jobId) {
    const jobs = {
        'frontend-dev': {
            title: 'Frontend Developer',
            company: 'Tech Solutions Ltd',
            location: 'Nairobi, Kenya',
            type: 'Full-time',
            salary: 'KSh 80,000 - 120,000',
            description: 'We are looking for a skilled frontend developer to join our team and help build amazing user experiences.',
            requirements: [
                '2+ years experience in frontend development',
                'Proficiency in HTML, CSS, JavaScript',
                'Experience with React.js or Vue.js',
                'Knowledge of responsive design',
                'Git version control experience'
            ]
        },
        'web-intern': {
            title: 'Web Development Intern',
            company: 'Digital Agency',
            location: 'Remote',
            type: 'Internship',
            salary: 'KSh 15,000 - 25,000',
            description: 'Great opportunity for students to gain real-world experience in web development.',
            requirements: [
                'Currently enrolled in computer science or related field',
                'Basic knowledge of HTML, CSS, JavaScript',
                'Eagerness to learn',
                'Good communication skills'
            ]
        },
        'graphic-designer': {
            title: 'Graphic Designer',
            company: 'Creative Studio',
            location: 'Nairobi, Kenya',
            type: 'Full-time',
            salary: 'KSh 50,000 - 80,000',
            description: 'Join our creative team to design stunning visuals for various clients and projects.',
            requirements: [
                'Portfolio demonstrating design skills',
                'Proficiency in Adobe Creative Suite',
                'Understanding of design principles',
                'Experience with print and digital media'
            ]
        },
        'backend-dev': {
            title: 'Backend Developer',
            company: 'Tech Startup',
            location: 'Nairobi, Kenya',
            type: 'Full-time',
            salary: 'KSh 90,000 - 140,000',
            description: 'Build robust backend systems and APIs for our growing platform.',
            requirements: [
                '3+ years backend development experience',
                'Proficiency in Node.js, Python, or Java',
                'Database design and management',
                'API development experience',
                'Cloud platform knowledge'
            ]
        }
    };
    
    return jobs[jobId];
}

function requestMentorship(mentorId) {
    showNotification('Mentorship request sent successfully! The mentor will contact you soon.', 'success');
}

function joinForum(forumId) {
    showNotification(`Joined ${forumId} discussion forum successfully!`, 'success');
}

function openForumLogin() {
    showNotification('Forum login feature coming soon!', 'info');
}

function viewRecentPosts() {
    showNotification('Recent posts feature coming soon!', 'info');
}

function initiateMpesaPayment() {
    showNotification('M-Pesa payment integration coming soon!', 'info');
}

function initiatePayPalPayment() {
    showNotification('PayPal payment integration coming soon!', 'info');
}

function showBankDetails() {
    const modal = document.createElement('div');
    modal.className = 'modal bank-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('bankModal')">&times;</span>
            <h2>Bank Transfer Details</h2>
            <div class="bank-details">
                <p><strong>Bank Name:</strong> Equity Bank</p>
                <p><strong>Account Name:</strong> Elgon Tech Hub</p>
                <p><strong>Account Number:</strong> 1234567890</p>
                <p><strong>Branch:</strong> Nairobi</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('bankModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'bankModal';
    document.body.appendChild(modal);
    openModal('bankModal');
}

function viewPortfolioItem(portfolioId) {
    const portfolioData = getPortfolioData(portfolioId);
    if (!portfolioData) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal portfolio-modal';
    modal.innerHTML = `
        <div class="modal-content portfolio-modal-content">
            <span class="close" onclick="closeModal('portfolioModal')">&times;</span>
            <h2>${portfolioData.title}</h2>
            <div class="portfolio-image">
                <img src="${portfolioData.image}" alt="${portfolioData.title}" class="portfolio-modal-img">
            </div>
            <div class="portfolio-description">
                <p>${portfolioData.description}</p>
            </div>
            <div class="portfolio-details">
                <p><strong>Student:</strong> ${portfolioData.student}</p>
                <p><strong>Program:</strong> ${portfolioData.program}</p>
                <p><strong>Technologies:</strong> ${portfolioData.technologies}</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('portfolioModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'portfolioModal';
    document.body.appendChild(modal);
    openModal('portfolioModal');
}

function getPortfolioData(portfolioId) {
    const portfolioDatabase = {
        'student-success-1': {
            title: 'E-commerce Website',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            description: 'A fully functional e-commerce website built with modern web technologies.',
            student: 'John Mwangi',
            program: 'Web Development',
            technologies: 'HTML, CSS, JavaScript, PHP, MySQL'
        },
        'student-success-2': {
            title: 'Mobile Banking App',
            image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            description: 'A mobile banking application with secure transaction features.',
            student: 'Sarah Wanjiku',
            program: 'Mobile Development',
            technologies: 'React Native, Firebase, JavaScript'
        },
        'web-dev-program': {
            title: 'Learning Management System',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            description: 'A comprehensive learning management system for online education.',
            student: 'David Ochieng',
            program: 'Web Development',
            technologies: 'React.js, Node.js, MongoDB'
        },
        'design-program': {
            title: 'Brand Identity Design',
            image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            description: 'Complete brand identity design for a local startup company.',
            student: 'Grace Akinyi',
            program: 'Graphic Design',
            technologies: 'Adobe Illustrator, Photoshop, InDesign'
        },
        'community-website': {
            title: 'Community Website',
            image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            description: 'A community website connecting local businesses and residents.',
            student: 'Peter Kimani',
            program: 'Web Development',
            technologies: 'WordPress, PHP, MySQL'
        },
        'education-app': {
            title: 'Educational Mobile App',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            description: 'An interactive educational app for primary school students.',
            student: 'Mary Wanjiku',
            program: 'Mobile Development',
            technologies: 'Flutter, Dart, Firebase'
        }
    };
    
    return portfolioDatabase[portfolioId];
}

function openDonationModal() {
    const modal = document.createElement('div');
    modal.className = 'modal donation-modal';
    modal.innerHTML = `
        <div class="modal-content donation-modal-content">
            <span class="close" onclick="closeModal('donationModal')">&times;</span>
            <h2>Support Our Mission</h2>
            <p>Help us provide quality technology education to more students in the community.</p>
            <div class="donation-options">
                <button class="btn btn-primary" onclick="initiateMpesaPayment()">Donate with M-Pesa</button>
                <button class="btn btn-primary" onclick="initiatePayPalPayment()">Donate with PayPal</button>
                <button class="btn btn-primary" onclick="showBankDetails()">Bank Transfer</button>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('donationModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'donationModal';
    document.body.appendChild(modal);
    openModal('donationModal');
}

function openTermsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal terms-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('termsModal')">&times;</span>
            <h2>Terms and Conditions</h2>
            <div class="terms-content">
                <p>By using our services, you agree to the following terms and conditions...</p>
                <p>This is a placeholder for the actual terms and conditions content.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('termsModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'termsModal';
    document.body.appendChild(modal);
    openModal('termsModal');
}

function openPrivacyModal() {
    const modal = document.createElement('div');
    modal.className = 'modal privacy-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('privacyModal')">&times;</span>
            <h2>Privacy Policy</h2>
            <div class="privacy-content">
                <p>We are committed to protecting your privacy and personal information...</p>
                <p>This is a placeholder for the actual privacy policy content.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('privacyModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'privacyModal';
    document.body.appendChild(modal);
    openModal('privacyModal');
}

// AI Chart functionality
function openAIChart() {
    const modal = document.createElement('div');
    modal.className = 'modal ai-chart-modal';
    modal.innerHTML = `
        <div class="modal-content ai-chart-modal-content">
            <span class="close" onclick="closeModal('aiChartModal')">&times;</span>
            <h2>AI Industry Growth Statistics</h2>
            <div class="chart-container">
                <div class="ai-stats-grid">
                    <div class="stat-item">
                        <h3>200+</h3>
                        <p>AI startups launched in East Africa</p>
                    </div>
                    <div class="stat-item">
                        <h3>40%</h3>
                        <p>Growth in tech jobs year-over-year</p>
                    </div>
                    <div class="stat-item">
                        <h3>85%</h3>
                        <p>Companies adopting AI technologies</p>
                    </div>
                    <div class="stat-item">
                        <h3>150%</h3>
                        <p>Increase in AI investment in the region</p>
                    </div>
                </div>
                <div class="chart-visualization">
                    <h3>AI Adoption Trends</h3>
                    <div class="progress-bars">
                        <div class="progress-item">
                            <span>Machine Learning</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 75%"></div>
                            </div>
                            <span>75%</span>
                        </div>
                        <div class="progress-item">
                            <span>Natural Language Processing</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 60%"></div>
                            </div>
                            <span>60%</span>
                        </div>
                        <div class="progress-item">
                            <span>Computer Vision</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 45%"></div>
                            </div>
                            <span>45%</span>
                        </div>
                        <div class="progress-item">
                            <span>Robotics</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 30%"></div>
                            </div>
                            <span>30%</span>
                        </div>
                    </div>
                </div>
                <div class="chart-insights">
                    <h3>Key Insights</h3>
                    <ul>
                        <li>AI adoption is accelerating across all sectors</li>
                        <li>Machine Learning leads in implementation</li>
                        <li>Healthcare and finance are early adopters</li>
                        <li>Startup ecosystem is driving innovation</li>
                    </ul>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="registerEvent('ai-meetup')">Register for AI Meetup</button>
                <button class="btn btn-secondary" onclick="closeModal('aiChartModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'aiChartModal';
    document.body.appendChild(modal);
    openModal('aiChartModal');
}

// News Management System
let newsDatabase = [];
let editingNewsId = null;

// Course Management System
let courseDatabase = [];
let editingCourseId = null;

// Job Management System
let jobDatabase = [];
let editingJobId = null;

// Initialize news management
function initializeNewsManagement() {
    // Load news from localStorage
    loadNewsFromStorage();
    
    // Set up admin access (Ctrl + Shift + N)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && e.key === 'N') {
            toggleAdminAccess();
        }
    });
    
    // Set up form submission
    const newsForm = document.getElementById('newsArticleForm');
    if (newsForm) {
        newsForm.addEventListener('submit', handleNewsFormSubmit);
    }
    
    // Set default date to today
    const dateInput = document.getElementById('newsDate');
    if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }
}

// Toggle admin access visibility
function toggleAdminAccess() {
    const adminAccess = document.getElementById('adminAccess');
    if (adminAccess) {
        adminAccess.style.display = adminAccess.style.display === 'none' ? 'block' : 'none';
    }
}

// Open news admin panel
function openNewsAdmin() {
    const adminPanel = document.getElementById('newsAdminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'flex';
        refreshNewsList();
    }
}

// Close news admin panel
function closeNewsAdmin() {
    const adminPanel = document.getElementById('newsAdminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'none';
        cancelNewsForm();
    }
}

// Show add news form
function showAddNewsForm() {
    const form = document.getElementById('newsForm');
    const formTitle = document.getElementById('formTitle');
    const newsForm = document.getElementById('newsArticleForm');
    
    if (form && formTitle && newsForm) {
        form.style.display = 'block';
        formTitle.textContent = 'Add New Article';
        newsForm.reset();
        editingNewsId = null;
        
        // Set default date to today
        const dateInput = document.getElementById('newsDate');
        if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
        }
    }
}

// Cancel news form
function cancelNewsForm() {
    const form = document.getElementById('newsForm');
    if (form) {
        form.style.display = 'none';
        editingNewsId = null;
    }
}

// Handle news form submission
function handleNewsFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newsData = {
        id: editingNewsId || generateNewsId(),
        title: formData.get('title'),
        content: formData.get('content'),
        category: formData.get('category'),
        image: formData.get('image') || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        date: formData.get('date') || new Date().toISOString().split('T')[0],
        createdAt: editingNewsId ? newsDatabase.find(n => n.id === editingNewsId)?.createdAt || new Date().toISOString() : new Date().toISOString()
    };
    
    if (editingNewsId) {
        // Update existing news
        const index = newsDatabase.findIndex(n => n.id === editingNewsId);
        if (index !== -1) {
            newsDatabase[index] = newsData;
            showNotification('News article updated successfully!', 'success');
        }
    } else {
        // Add new news
        newsDatabase.unshift(newsData); // Add to beginning for newest first
        showNotification('News article added successfully!', 'success');
    }
    
    // Save to localStorage
    saveNewsToStorage();
    
    // Refresh the news list and main page
    refreshNewsList();
    updateMainNewsDisplay();
    
    // Reset form
    cancelNewsForm();
}

// Generate unique news ID
function generateNewsId() {
    return 'news-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// Refresh news list in admin panel
function refreshNewsList() {
    const container = document.getElementById('newsListContainer');
    if (!container) return;
    
    if (newsDatabase.length === 0) {
        container.innerHTML = '<p>No news articles found. Add your first article!</p>';
        return;
    }
    
    container.innerHTML = newsDatabase.map(news => `
        <div class="news-item-admin">
            <div class="news-item-header">
                <div>
                    <h4 class="news-item-title">${news.title}</h4>
                    <div class="news-item-meta">
                        <span><strong>Category:</strong> ${news.category}</span>
                        <span><strong>Date:</strong> ${formatDate(news.date)}</span>
                        <span><strong>Created:</strong> ${formatDate(news.createdAt)}</span>
                    </div>
                </div>
            </div>
            <div class="news-item-content">
                ${news.content.length > 150 ? news.content.substring(0, 150) + '...' : news.content}
            </div>
            <div class="news-item-actions">
                <button class="btn btn-primary" onclick="editNews('${news.id}')">Edit</button>
                <button class="btn btn-outline" onclick="viewNews('${news.id}')">View</button>
                <button class="btn btn-secondary" onclick="deleteNews('${news.id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

// Edit news article
function editNews(newsId) {
    const news = newsDatabase.find(n => n.id === newsId);
    if (!news) return;
    
    editingNewsId = newsId;
    
    // Populate form
    document.getElementById('newsTitle').value = news.title;
    document.getElementById('newsContent').value = news.content;
    document.getElementById('newsCategory').value = news.category;
    document.getElementById('newsImage').value = news.image;
    document.getElementById('newsDate').value = news.date;
    
    // Show form
    const form = document.getElementById('newsForm');
    const formTitle = document.getElementById('formTitle');
    
    if (form && formTitle) {
        form.style.display = 'block';
        formTitle.textContent = 'Edit Article';
        form.scrollIntoView({ behavior: 'smooth' });
    }
}

// View news article
function viewNews(newsId) {
    const news = newsDatabase.find(n => n.id === newsId);
    if (!news) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal news-preview-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('newsPreviewModal')">&times;</span>
            <h2>${news.title}</h2>
            <div class="news-preview-meta">
                <span><strong>Category:</strong> ${news.category}</span>
                <span><strong>Date:</strong> ${formatDate(news.date)}</span>
            </div>
            <div class="news-preview-content">
                <p>${news.content}</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal('newsPreviewModal')">Close</button>
            </div>
        </div>
    `;
    modal.id = 'newsPreviewModal';
    document.body.appendChild(modal);
    openModal('newsPreviewModal');
}

// Delete news article
function deleteNews(newsId) {
    if (confirm('Are you sure you want to delete this news article?')) {
        newsDatabase = newsDatabase.filter(n => n.id !== newsId);
        saveNewsToStorage();
        refreshNewsList();
        updateMainNewsDisplay();
        showNotification('News article deleted successfully!', 'success');
    }
}

// Update main news display on the website
function updateMainNewsDisplay() {
    const newsGrid = document.querySelector('.news-grid');
    if (!newsGrid) return;
    
    // Get the first 6 news articles (or all if less than 6)
    const displayNews = newsDatabase.slice(0, 6);
    
    if (displayNews.length === 0) {
        newsGrid.innerHTML = '<p>No news articles available. Check back later!</p>';
        return;
    }
    
    newsGrid.innerHTML = displayNews.map(news => `
        <article class="news-item" data-category="${news.category}">
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}" class="news-img">
                <div class="news-badge">${news.category.charAt(0).toUpperCase() + news.category.slice(1)}</div>
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span class="news-date"><i class="fas fa-calendar"></i> ${formatDate(news.date)}</span>
                    <span class="news-category">${news.category.charAt(0).toUpperCase() + news.category.slice(1)}</span>
                </div>
                <h3>${news.title}</h3>
                <p>${news.content.length > 150 ? news.content.substring(0, 150) + '...' : news.content}</p>
                <div class="news-actions">
                    <button class="btn btn-outline" onclick="openNewsModal('${news.id}')">Read More</button>
                </div>
            </div>
        </article>
    `).join('');
}

// Load news from localStorage
function loadNewsFromStorage() {
    const stored = localStorage.getItem('elgonTechNews');
    if (stored) {
        try {
            newsDatabase = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading news from storage:', e);
            newsDatabase = [];
        }
    }
    
    // If no stored news, initialize with default news
    if (newsDatabase.length === 0) {
        initializeDefaultNews();
    }
    
    // Update main display
    updateMainNewsDisplay();
}

// Save news to localStorage
function saveNewsToStorage() {
    try {
        localStorage.setItem('elgonTechNews', JSON.stringify(newsDatabase));
    } catch (e) {
        console.error('Error saving news to storage:', e);
        showNotification('Error saving news. Please try again.', 'error');
    }
}

// Initialize with default news if none exists
function initializeDefaultNews() {
    newsDatabase = [
        {
            id: 'webdev-bootcamp',
            title: 'Advanced Web Development Bootcamp Launched',
            content: 'We\'re excited to announce our new intensive 12-week web development bootcamp covering React, Node.js, and modern deployment practices.',
            category: 'programs',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            date: '2024-03-01',
            createdAt: '2024-03-01T10:00:00Z'
        },
        {
            id: 'sarah-success',
            title: 'Student Success: Sarah Lands Dream Job at Tech Startup',
            content: 'Former student Sarah Mwangi has secured a position as a full-stack developer at a leading Nairobi tech startup after completing our web development program.',
            category: 'achievements',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            date: '2024-02-28',
            createdAt: '2024-02-28T14:30:00Z'
        },
        {
            id: 'industry-growth',
            title: 'Tech Industry Growth in East Africa: Opportunities for Developers',
            content: 'Analysis of the booming tech sector in East Africa and how our programs prepare students for emerging opportunities in fintech, agritech, and e-commerce.',
            category: 'industry',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            date: '2024-02-25',
            createdAt: '2024-02-25T09:15:00Z'
        },
        {
            id: 'ai-meetup',
            title: 'Tech Meetup: AI and Machine Learning in Business',
            content: 'Join us for an evening of networking and learning about practical applications of AI and ML in business. Guest speakers from leading tech companies will share insights.',
            category: 'events',
            image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            date: '2024-03-05',
            createdAt: '2024-03-05T16:00:00Z'
        },
        {
            id: 'design-masterclass',
            title: 'Graphic Design Masterclass Series Begins',
            content: 'Our comprehensive graphic design program now includes advanced modules on UI/UX design, brand identity, and digital marketing materials.',
            category: 'programs',
            image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            date: '2024-02-20',
            createdAt: '2024-02-20T11:45:00Z'
        },
        {
            id: 'excellence-award',
            title: 'Elgon Tech Hub Wins Regional Education Excellence Award',
            content: 'We\'re proud to announce that Elgon Tech Hub has been recognized for outstanding contribution to technology education in the region.',
            category: 'achievements',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            date: '2024-02-15',
            createdAt: '2024-02-15T13:20:00Z'
        }
    ];
    
    saveNewsToStorage();
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Update the openNewsModal function to work with dynamic news
function openNewsModal(newsId) {
    const news = newsDatabase.find(n => n.id === newsId);
    if (!news) {
        // Fallback to original static news data
        const newsData = getNewsData(newsId);
        if (!newsData) return;
        
        const modal = document.createElement('div');
        modal.className = 'modal news-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="closeModal('newsModal')">&times;</span>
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
        return;
    }
    
    // Handle dynamic news
    const modal = document.createElement('div');
    modal.className = 'modal news-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal('newsModal')">&times;</span>
            <h2>${news.title}</h2>
            <div class="news-meta">
                <span><strong>Category:</strong> ${news.category.charAt(0).toUpperCase() + news.category.slice(1)}</span>
                <span><strong>Date:</strong> ${formatDate(news.date)}</span>
            </div>
            <div class="news-content">
                <p>${news.content}</p>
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
}/ /   C o u r s e   M a n a g e m e n t   F u n c t i o n s 
 
 f u n c t i o n   o p e n C o u r s e A d m i n ( )   { 
 
         c o n s t   a d m i n P a n e l   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e A d m i n P a n e l ' ) ; 
 
         i f   ( a d m i n P a n e l )   { 
 
                 a d m i n P a n e l . s t y l e . d i s p l a y   =   ' f l e x ' ; 
 
                 l o a d C o u r s e s F r o m S t o r a g e ( ) ; 
 
                 r e f r e s h C o u r s e L i s t ( ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   c l o s e C o u r s e A d m i n ( )   { 
 
         c o n s t   a d m i n P a n e l   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e A d m i n P a n e l ' ) ; 
 
         i f   ( a d m i n P a n e l )   { 
 
                 a d m i n P a n e l . s t y l e . d i s p l a y   =   ' n o n e ' ; 
 
                 c a n c e l C o u r s e F o r m ( ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   s h o w A d d C o u r s e F o r m ( )   { 
 
         c o n s t   f o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e F o r m ' ) ; 
 
         c o n s t   f o r m T i t l e   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e F o r m T i t l e ' ) ; 
 
         c o n s t   c o u r s e F o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e A r t i c l e F o r m ' ) ; 
 
         
 
         i f   ( f o r m   & &   f o r m T i t l e   & &   c o u r s e F o r m )   { 
 
                 f o r m . s t y l e . d i s p l a y   =   ' b l o c k ' ; 
 
                 f o r m T i t l e . t e x t C o n t e n t   =   ' A d d   N e w   C o u r s e ' ; 
 
                 c o u r s e F o r m . r e s e t ( ) ; 
 
                 e d i t i n g C o u r s e I d   =   n u l l ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   c a n c e l C o u r s e F o r m ( )   { 
 
         c o n s t   f o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e F o r m ' ) ; 
 
         i f   ( f o r m )   { 
 
                 f o r m . s t y l e . d i s p l a y   =   ' n o n e ' ; 
 
                 e d i t i n g C o u r s e I d   =   n u l l ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   h a n d l e C o u r s e F o r m S u b m i t ( e v e n t )   { 
 
         e v e n t . p r e v e n t D e f a u l t ( ) ; 
 
         
 
         c o n s t   f o r m D a t a   =   n e w   F o r m D a t a ( e v e n t . t a r g e t ) ; 
 
         c o n s t   c o u r s e D a t a   =   { 
 
                 i d :   e d i t i n g C o u r s e I d   | |   g e n e r a t e C o u r s e I d ( ) , 
 
                 t i t l e :   f o r m D a t a . g e t ( ' t i t l e ' ) , 
 
                 d e s c r i p t i o n :   f o r m D a t a . g e t ( ' d e s c r i p t i o n ' ) , 
 
                 l e v e l :   f o r m D a t a . g e t ( ' l e v e l ' ) , 
 
                 d u r a t i o n :   f o r m D a t a . g e t ( ' d u r a t i o n ' ) , 
 
                 p r i c e :   p a r s e I n t ( f o r m D a t a . g e t ( ' p r i c e ' ) )   | |   0 , 
 
                 i m a g e :   f o r m D a t a . g e t ( ' i m a g e ' )   | |   ' h t t p s : / / i m a g e s . u n s p l a s h . c o m / p h o t o - 1 5 1 6 3 2 1 3 1 8 4 2 3 - f 0 6 f 8 5 e 5 0 4 b 3 ? i x l i b = r b - 4 . 0 . 3 & a u t o = f o r m a t & f i t = c r o p & w = 1 0 0 0 & q = 8 0 ' , 
 
                 f e a t u r e s :   f o r m D a t a . g e t ( ' f e a t u r e s ' ) . s p l i t ( ' \ n ' ) . f i l t e r ( f   = >   f . t r i m ( ) ) , 
 
                 c r e a t e d A t :   e d i t i n g C o u r s e I d   ?   c o u r s e D a t a b a s e . f i n d ( c   = >   c . i d   = = =   e d i t i n g C o u r s e I d ) ? . c r e a t e d A t   | |   n e w   D a t e ( ) . t o I S O S t r i n g ( )   :   n e w   D a t e ( ) . t o I S O S t r i n g ( ) 
 
         } ; 
 
         
 
         i f   ( e d i t i n g C o u r s e I d )   { 
 
                 / /   U p d a t e   e x i s t i n g   c o u r s e 
 
                 c o n s t   i n d e x   =   c o u r s e D a t a b a s e . f i n d I n d e x ( c   = >   c . i d   = = =   e d i t i n g C o u r s e I d ) ; 
 
                 i f   ( i n d e x   ! = =   - 1 )   { 
 
                         c o u r s e D a t a b a s e [ i n d e x ]   =   c o u r s e D a t a ; 
 
                         s h o w N o t i f i c a t i o n ( ' C o u r s e   u p d a t e d   s u c c e s s f u l l y ! ' ,   ' s u c c e s s ' ) ; 
 
                 } 
 
         }   e l s e   { 
 
                 / /   A d d   n e w   c o u r s e 
 
                 c o u r s e D a t a b a s e . u n s h i f t ( c o u r s e D a t a ) ; 
 
                 s h o w N o t i f i c a t i o n ( ' C o u r s e   a d d e d   s u c c e s s f u l l y ! ' ,   ' s u c c e s s ' ) ; 
 
         } 
 
         
 
         / /   S a v e   t o   l o c a l S t o r a g e 
 
         s a v e C o u r s e s T o S t o r a g e ( ) ; 
 
         
 
         / /   R e f r e s h   t h e   c o u r s e   l i s t   a n d   m a i n   p a g e 
 
         r e f r e s h C o u r s e L i s t ( ) ; 
 
         u p d a t e M a i n C o u r s e D i s p l a y ( ) ; 
 
         
 
         / /   R e s e t   f o r m 
 
         c a n c e l C o u r s e F o r m ( ) ; 
 
 } 
 
 
 
 f u n c t i o n   g e n e r a t e C o u r s e I d ( )   { 
 
         r e t u r n   ' c o u r s e - '   +   D a t e . n o w ( )   +   ' - '   +   M a t h . r a n d o m ( ) . t o S t r i n g ( 3 6 ) . s u b s t r ( 2 ,   9 ) ; 
 
 } 
 
 
 
 f u n c t i o n   r e f r e s h C o u r s e L i s t ( )   { 
 
         c o n s t   c o n t a i n e r   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e L i s t C o n t a i n e r ' ) ; 
 
         i f   ( ! c o n t a i n e r )   r e t u r n ; 
 
         
 
         i f   ( c o u r s e D a t a b a s e . l e n g t h   = = =   0 )   { 
 
                 c o n t a i n e r . i n n e r H T M L   =   ' < p > N o   c o u r s e s   f o u n d .   A d d   y o u r   f i r s t   c o u r s e ! < / p > ' ; 
 
                 r e t u r n ; 
 
         } 
 
         
 
         c o n t a i n e r . i n n e r H T M L   =   c o u r s e D a t a b a s e . m a p ( c o u r s e   = >   ` 
 
                 < d i v   c l a s s = " c o u r s e - i t e m - a d m i n " > 
 
                         < d i v   c l a s s = " c o u r s e - i t e m - h e a d e r " > 
 
                                 < d i v > 
 
                                         < h 4   c l a s s = " c o u r s e - i t e m - t i t l e " > $ { c o u r s e . t i t l e } < / h 4 > 
 
                                         < d i v   c l a s s = " c o u r s e - i t e m - m e t a " > 
 
                                                 < s p a n > < s t r o n g > L e v e l : < / s t r o n g >   < s p a n   c l a s s = " l e v e l - b a d g e   $ { c o u r s e . l e v e l } " > $ { c o u r s e . l e v e l } < / s p a n > < / s p a n > 
 
                                                 < s p a n > < s t r o n g > D u r a t i o n : < / s t r o n g >   $ { c o u r s e . d u r a t i o n } < / s p a n > 
 
                                                 < s p a n > < s t r o n g > P r i c e : < / s t r o n g >   < s p a n   c l a s s = " p r i c e - d i s p l a y " > K S h   $ { c o u r s e . p r i c e . t o L o c a l e S t r i n g ( ) } < / s p a n > < / s p a n > 
 
                                                 < s p a n > < s t r o n g > C r e a t e d : < / s t r o n g >   $ { f o r m a t D a t e ( c o u r s e . c r e a t e d A t ) } < / s p a n > 
 
                                         < / d i v > 
 
                                 < / d i v > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " c o u r s e - i t e m - c o n t e n t " > 
 
                                 $ { c o u r s e . d e s c r i p t i o n } 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " c o u r s e - i t e m - a c t i o n s " > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - p r i m a r y "   o n c l i c k = " e d i t C o u r s e ( ' $ { c o u r s e . i d } ' ) " > E d i t < / b u t t o n > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - o u t l i n e "   o n c l i c k = " v i e w C o u r s e ( ' $ { c o u r s e . i d } ' ) " > V i e w < / b u t t o n > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - s e c o n d a r y "   o n c l i c k = " d e l e t e C o u r s e ( ' $ { c o u r s e . i d } ' ) " > D e l e t e < / b u t t o n > 
 
                         < / d i v > 
 
                 < / d i v > 
 
         ` ) . j o i n ( ' ' ) ; 
 
 } 
 
 
 
 f u n c t i o n   e d i t C o u r s e ( c o u r s e I d )   { 
 
         c o n s t   c o u r s e   =   c o u r s e D a t a b a s e . f i n d ( c   = >   c . i d   = = =   c o u r s e I d ) ; 
 
         i f   ( ! c o u r s e )   r e t u r n ; 
 
         
 
         e d i t i n g C o u r s e I d   =   c o u r s e I d ; 
 
         
 
         / /   P o p u l a t e   f o r m 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e T i t l e ' ) . v a l u e   =   c o u r s e . t i t l e ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e D e s c r i p t i o n ' ) . v a l u e   =   c o u r s e . d e s c r i p t i o n ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e L e v e l ' ) . v a l u e   =   c o u r s e . l e v e l ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e D u r a t i o n ' ) . v a l u e   =   c o u r s e . d u r a t i o n ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e P r i c e ' ) . v a l u e   =   c o u r s e . p r i c e ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e I m a g e ' ) . v a l u e   =   c o u r s e . i m a g e ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e F e a t u r e s ' ) . v a l u e   =   c o u r s e . f e a t u r e s . j o i n ( ' \ n ' ) ; 
 
         
 
         / /   S h o w   f o r m 
 
         c o n s t   f o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e F o r m ' ) ; 
 
         c o n s t   f o r m T i t l e   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e F o r m T i t l e ' ) ; 
 
         
 
         i f   ( f o r m   & &   f o r m T i t l e )   { 
 
                 f o r m . s t y l e . d i s p l a y   =   ' b l o c k ' ; 
 
                 f o r m T i t l e . t e x t C o n t e n t   =   ' E d i t   C o u r s e ' ; 
 
                 f o r m . s c r o l l I n t o V i e w ( {   b e h a v i o r :   ' s m o o t h '   } ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   v i e w C o u r s e ( c o u r s e I d )   { 
 
         c o n s t   c o u r s e   =   c o u r s e D a t a b a s e . f i n d ( c   = >   c . i d   = = =   c o u r s e I d ) ; 
 
         i f   ( ! c o u r s e )   r e t u r n ; 
 
         
 
         c o n s t   m o d a l   =   d o c u m e n t . c r e a t e E l e m e n t ( ' d i v ' ) ; 
 
         m o d a l . c l a s s N a m e   =   ' m o d a l   c o u r s e - p r e v i e w - m o d a l ' ; 
 
         m o d a l . i n n e r H T M L   =   ` 
 
                 < d i v   c l a s s = " m o d a l - c o n t e n t " > 
 
                         < s p a n   c l a s s = " c l o s e "   o n c l i c k = " c l o s e M o d a l ( ' c o u r s e P r e v i e w M o d a l ' ) " > & t i m e s ; < / s p a n > 
 
                         < h 2 > $ { c o u r s e . t i t l e } < / h 2 > 
 
                         < d i v   c l a s s = " c o u r s e - p r e v i e w - m e t a " > 
 
                                 < s p a n > < s t r o n g > L e v e l : < / s t r o n g >   < s p a n   c l a s s = " l e v e l - b a d g e   $ { c o u r s e . l e v e l } " > $ { c o u r s e . l e v e l } < / s p a n > < / s p a n > 
 
                                 < s p a n > < s t r o n g > D u r a t i o n : < / s t r o n g >   $ { c o u r s e . d u r a t i o n } < / s p a n > 
 
                                 < s p a n > < s t r o n g > P r i c e : < / s t r o n g >   < s p a n   c l a s s = " p r i c e - d i s p l a y " > K S h   $ { c o u r s e . p r i c e . t o L o c a l e S t r i n g ( ) } < / s p a n > < / s p a n > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " c o u r s e - p r e v i e w - c o n t e n t " > 
 
                                 < p > < s t r o n g > D e s c r i p t i o n : < / s t r o n g > < / p > 
 
                                 < p > $ { c o u r s e . d e s c r i p t i o n } < / p > 
 
                                 < p > < s t r o n g > F e a t u r e s : < / s t r o n g > < / p > 
 
                                 < u l > 
 
                                         $ { c o u r s e . f e a t u r e s . m a p ( f e a t u r e   = >   ` < l i > $ { f e a t u r e } < / l i > ` ) . j o i n ( ' ' ) } 
 
                                 < / u l > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " m o d a l - a c t i o n s " > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - s e c o n d a r y "   o n c l i c k = " c l o s e M o d a l ( ' c o u r s e P r e v i e w M o d a l ' ) " > C l o s e < / b u t t o n > 
 
                         < / d i v > 
 
                 < / d i v > 
 
         ` ; 
 
         m o d a l . i d   =   ' c o u r s e P r e v i e w M o d a l ' ; 
 
         d o c u m e n t . b o d y . a p p e n d C h i l d ( m o d a l ) ; 
 
         o p e n M o d a l ( ' c o u r s e P r e v i e w M o d a l ' ) ; 
 
 } 
 
 
 
 f u n c t i o n   d e l e t e C o u r s e ( c o u r s e I d )   { 
 
         i f   ( c o n f i r m ( ' A r e   y o u   s u r e   y o u   w a n t   t o   d e l e t e   t h i s   c o u r s e ? ' ) )   { 
 
                 c o u r s e D a t a b a s e   =   c o u r s e D a t a b a s e . f i l t e r ( c   = >   c . i d   ! = =   c o u r s e I d ) ; 
 
                 s a v e C o u r s e s T o S t o r a g e ( ) ; 
 
                 r e f r e s h C o u r s e L i s t ( ) ; 
 
                 u p d a t e M a i n C o u r s e D i s p l a y ( ) ; 
 
                 s h o w N o t i f i c a t i o n ( ' C o u r s e   d e l e t e d   s u c c e s s f u l l y ! ' ,   ' s u c c e s s ' ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   l o a d C o u r s e s F r o m S t o r a g e ( )   { 
 
         c o n s t   s t o r e d   =   l o c a l S t o r a g e . g e t I t e m ( ' e l g o n T e c h C o u r s e s ' ) ; 
 
         i f   ( s t o r e d )   { 
 
                 t r y   { 
 
                         c o u r s e D a t a b a s e   =   J S O N . p a r s e ( s t o r e d ) ; 
 
                 }   c a t c h   ( e )   { 
 
                         c o n s o l e . e r r o r ( ' E r r o r   l o a d i n g   c o u r s e s   f r o m   s t o r a g e : ' ,   e ) ; 
 
                         c o u r s e D a t a b a s e   =   [ ] ; 
 
                 } 
 
         } 
 
         
 
         / /   I f   n o   s t o r e d   c o u r s e s ,   i n i t i a l i z e   w i t h   d e f a u l t   c o u r s e s 
 
         i f   ( c o u r s e D a t a b a s e . l e n g t h   = = =   0 )   { 
 
                 i n i t i a l i z e D e f a u l t C o u r s e s ( ) ; 
 
         } 
 
         
 
         / /   U p d a t e   m a i n   d i s p l a y 
 
         u p d a t e M a i n C o u r s e D i s p l a y ( ) ; 
 
 } 
 
 
 
 f u n c t i o n   s a v e C o u r s e s T o S t o r a g e ( )   { 
 
         t r y   { 
 
                 l o c a l S t o r a g e . s e t I t e m ( ' e l g o n T e c h C o u r s e s ' ,   J S O N . s t r i n g i f y ( c o u r s e D a t a b a s e ) ) ; 
 
         }   c a t c h   ( e )   { 
 
                 c o n s o l e . e r r o r ( ' E r r o r   s a v i n g   c o u r s e s   t o   s t o r a g e : ' ,   e ) ; 
 
                 s h o w N o t i f i c a t i o n ( ' E r r o r   s a v i n g   c o u r s e s .   P l e a s e   t r y   a g a i n . ' ,   ' e r r o r ' ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   i n i t i a l i z e D e f a u l t C o u r s e s ( )   { 
 
         c o u r s e D a t a b a s e   =   [ 
 
                 { 
 
                         i d :   ' c o m p u t e r - c l a s s e s ' , 
 
                         t i t l e :   ' C o m p u t e r   C l a s s e s ' , 
 
                         d e s c r i p t i o n :   ' L e a r n   t h e   f u n d a m e n t a l s   o f   c o m p u t e r   o p e r a t i o n s ,   M i c r o s o f t   O f f i c e ,   a n d   b a s i c   c o m p u t e r   m a i n t e n a n c e . ' , 
 
                         l e v e l :   ' b e g i n n e r ' , 
 
                         d u r a t i o n :   ' 8   w e e k s ' , 
 
                         p r i c e :   1 5 0 0 0 , 
 
                         i m a g e :   ' h t t p s : / / i m a g e s . u n s p l a s h . c o m / p h o t o - 1 5 1 6 3 2 1 3 1 8 4 2 3 - f 0 6 f 8 5 e 5 0 4 b 3 ? i x l i b = r b - 4 . 0 . 3 & a u t o = f o r m a t & f i t = c r o p & w = 1 0 0 0 & q = 8 0 ' , 
 
                         f e a t u r e s :   [ 
 
                                 ' I n t r o d u c t i o n   t o   C o m p u t e r s ' , 
 
                                 ' M i c r o s o f t   W o r d ' , 
 
                                 ' M i c r o s o f t   E x c e l ' , 
 
                                 ' M i c r o s o f t   P o w e r P o i n t ' , 
 
                                 ' I n t e r n e t   a n d   E m a i l ' , 
 
                                 ' B a s i c   C o m p u t e r   M a i n t e n a n c e ' 
 
                         ] , 
 
                         c r e a t e d A t :   ' 2 0 2 4 - 0 1 - 1 5 T 1 0 : 0 0 : 0 0 Z ' 
 
                 } , 
 
                 { 
 
                         i d :   ' w e b - d e v e l o p m e n t - c l a s s e s ' , 
 
                         t i t l e :   ' W e b   D e v e l o p m e n t   C l a s s e s ' , 
 
                         d e s c r i p t i o n :   ' M a s t e r   m o d e r n   w e b   d e v e l o p m e n t   w i t h   H T M L ,   C S S ,   J a v a S c r i p t ,   a n d   p o p u l a r   f r a m e w o r k s . ' , 
 
                         l e v e l :   ' i n t e r m e d i a t e ' , 
 
                         d u r a t i o n :   ' 1 2   w e e k s ' , 
 
                         p r i c e :   2 5 0 0 0 , 
 
                         i m a g e :   ' h t t p s : / / i m a g e s . u n s p l a s h . c o m / p h o t o - 1 4 6 1 7 4 9 2 8 0 6 8 4 - d c c b a 6 3 0 e 2 f 6 ? i x l i b = r b - 4 . 0 . 3 & a u t o = f o r m a t & f i t = c r o p & w = 1 0 0 0 & q = 8 0 ' , 
 
                         f e a t u r e s :   [ 
 
                                 ' H T M L 5   a n d   C S S 3 ' , 
 
                                 ' J a v a S c r i p t   F u n d a m e n t a l s ' , 
 
                                 ' R e a c t . j s ' , 
 
                                 ' N o d e . j s ' , 
 
                                 ' D a t a b a s e   D e s i g n ' , 
 
                                 ' P r o j e c t   D e v e l o p m e n t ' 
 
                         ] , 
 
                         c r e a t e d A t :   ' 2 0 2 4 - 0 1 - 2 0 T 1 4 : 3 0 : 0 0 Z ' 
 
                 } , 
 
                 { 
 
                         i d :   ' g r a p h i c - d e s i g n - c l a s s e s ' , 
 
                         t i t l e :   ' G r a p h i c   D e s i g n   C l a s s e s ' , 
 
                         d e s c r i p t i o n :   ' C r e a t e   s t u n n i n g   v i s u a l   d e s i g n s   u s i n g   i n d u s t r y - s t a n d a r d   t o o l s   a n d   t e c h n i q u e s . ' , 
 
                         l e v e l :   ' i n t e r m e d i a t e ' , 
 
                         d u r a t i o n :   ' 1 0   w e e k s ' , 
 
                         p r i c e :   2 0 0 0 0 , 
 
                         i m a g e :   ' h t t p s : / / i m a g e s . u n s p l a s h . c o m / p h o t o - 1 5 5 8 6 5 5 1 4 6 - 9 f 4 0 1 3 8 e d f e b ? i x l i b = r b - 4 . 0 . 3 & a u t o = f o r m a t & f i t = c r o p & w = 1 0 0 0 & q = 8 0 ' , 
 
                         f e a t u r e s :   [ 
 
                                 ' D e s i g n   P r i n c i p l e s ' , 
 
                                 ' A d o b e   P h o t o s h o p ' , 
 
                                 ' A d o b e   I l l u s t r a t o r ' , 
 
                                 ' A d o b e   I n D e s i g n ' , 
 
                                 ' B r a n d   I d e n t i t y   D e s i g n ' , 
 
                                 ' P o r t f o l i o   D e v e l o p m e n t ' 
 
                         ] , 
 
                         c r e a t e d A t :   ' 2 0 2 4 - 0 1 - 2 5 T 1 1 : 4 5 : 0 0 Z ' 
 
                 } 
 
         ] ; 
 
         
 
         s a v e C o u r s e s T o S t o r a g e ( ) ; 
 
 } 
 
 
 
 f u n c t i o n   u p d a t e M a i n C o u r s e D i s p l a y ( )   { 
 
         c o n s t   c o u r s e G r i d   =   d o c u m e n t . q u e r y S e l e c t o r ( ' . c o u r s e s - g r i d ' ) ; 
 
         i f   ( ! c o u r s e G r i d )   r e t u r n ; 
 
         
 
         / /   G e t   a l l   c o u r s e s 
 
         c o n s t   d i s p l a y C o u r s e s   =   c o u r s e D a t a b a s e ; 
 
         
 
         i f   ( d i s p l a y C o u r s e s . l e n g t h   = = =   0 )   { 
 
                 c o u r s e G r i d . i n n e r H T M L   =   ' < p > N o   c o u r s e s   a v a i l a b l e .   C h e c k   b a c k   l a t e r ! < / p > ' ; 
 
                 r e t u r n ; 
 
         } 
 
         
 
         c o u r s e G r i d . i n n e r H T M L   =   d i s p l a y C o u r s e s . m a p ( c o u r s e   = >   ` 
 
                 < d i v   c l a s s = " c o u r s e - c a r d "   d a t a - l e v e l = " $ { c o u r s e . l e v e l } " > 
 
                         < d i v   c l a s s = " c o u r s e - i m a g e " > 
 
                                 < i m g   s r c = " $ { c o u r s e . i m a g e } "   a l t = " $ { c o u r s e . t i t l e } "   c l a s s = " c o u r s e - i m g " > 
 
                                 < d i v   c l a s s = " c o u r s e - b a d g e " > $ { c o u r s e . l e v e l . c h a r A t ( 0 ) . t o U p p e r C a s e ( )   +   c o u r s e . l e v e l . s l i c e ( 1 ) } < / d i v > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " c o u r s e - c o n t e n t " > 
 
                                 < h 3 > $ { c o u r s e . t i t l e } < / h 3 > 
 
                                 < p   c l a s s = " c o u r s e - d e s c r i p t i o n " > $ { c o u r s e . d e s c r i p t i o n } < / p > 
 
                                 < d i v   c l a s s = " c o u r s e - m e t a " > 
 
                                         < d i v   c l a s s = " m e t a - i t e m " > 
 
                                                 < i   c l a s s = " f a s   f a - c l o c k " > < / i > 
 
                                                 < s p a n > $ { c o u r s e . d u r a t i o n } < / s p a n > 
 
                                         < / d i v > 
 
                                         < d i v   c l a s s = " m e t a - i t e m " > 
 
                                                 < i   c l a s s = " f a s   f a - u s e r s " > < / i > 
 
                                                 < s p a n > $ { c o u r s e . l e v e l . c h a r A t ( 0 ) . t o U p p e r C a s e ( )   +   c o u r s e . l e v e l . s l i c e ( 1 ) } < / s p a n > 
 
                                         < / d i v > 
 
                                 < / d i v > 
 
                                 < d i v   c l a s s = " c o u r s e - f e a t u r e s " > 
 
                                         < h 4 > W h a t   Y o u ' l l   L e a r n : < / h 4 > 
 
                                         < u l > 
 
                                                 $ { c o u r s e . f e a t u r e s . s l i c e ( 0 ,   3 ) . m a p ( f e a t u r e   = >   ` < l i > $ { f e a t u r e } < / l i > ` ) . j o i n ( ' ' ) } 
 
                                                 $ { c o u r s e . f e a t u r e s . l e n g t h   >   3   ?   ' < l i > A n d   m o r e . . . < / l i > '   :   ' ' } 
 
                                         < / u l > 
 
                                 < / d i v > 
 
                                 < d i v   c l a s s = " c o u r s e - p r i c e " > 
 
                                         < s p a n   c l a s s = " p r i c e " > K S h   $ { c o u r s e . p r i c e . t o L o c a l e S t r i n g ( ) } < / s p a n > 
 
                                         < s p a n   c l a s s = " p r i c e - n o t e " > F u l l   p a y m e n t < / s p a n > 
 
                                 < / d i v > 
 
                                 < d i v   c l a s s = " c o u r s e - a c t i o n s " > 
 
                                         < b u t t o n   c l a s s = " b t n   b t n - p r i m a r y "   o n c l i c k = " e n r o l l C o u r s e ( ' $ { c o u r s e . i d } ' ) " > E n r o l l   N o w < / b u t t o n > 
 
                                         < b u t t o n   c l a s s = " b t n   b t n - o u t l i n e "   o n c l i c k = " v i e w C o u r s e D e t a i l s ( ' $ { c o u r s e . i d } ' ) " > V i e w   D e t a i l s < / b u t t o n > 
 
                                 < / d i v > 
 
                         < / d i v > 
 
                 < / d i v > 
 
         ` ) . j o i n ( ' ' ) ; 
 
 } 
 
 
 
 / /   S e t   u p   c o u r s e   f o r m   s u b m i s s i o n 
 
 f u n c t i o n   s e t u p C o u r s e F o r m ( )   { 
 
         c o n s t   c o u r s e F o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' c o u r s e A r t i c l e F o r m ' ) ; 
 
         i f   ( c o u r s e F o r m )   { 
 
                 c o u r s e F o r m . a d d E v e n t L i s t e n e r ( ' s u b m i t ' ,   h a n d l e C o u r s e F o r m S u b m i t ) ; 
 
         } 
 
 } 
 
 / /   J o b   M a n a g e m e n t   F u n c t i o n s 
 
 f u n c t i o n   o p e n J o b A d m i n ( )   { 
 
         c o n s t   a d m i n P a n e l   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b A d m i n P a n e l ' ) ; 
 
         i f   ( a d m i n P a n e l )   { 
 
                 a d m i n P a n e l . s t y l e . d i s p l a y   =   ' f l e x ' ; 
 
                 l o a d J o b s F r o m S t o r a g e ( ) ; 
 
                 r e f r e s h J o b L i s t ( ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   c l o s e J o b A d m i n ( )   { 
 
         c o n s t   a d m i n P a n e l   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b A d m i n P a n e l ' ) ; 
 
         i f   ( a d m i n P a n e l )   { 
 
                 a d m i n P a n e l . s t y l e . d i s p l a y   =   ' n o n e ' ; 
 
                 c a n c e l J o b F o r m ( ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   s h o w A d d J o b F o r m ( )   { 
 
         c o n s t   f o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b F o r m ' ) ; 
 
         c o n s t   f o r m T i t l e   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b F o r m T i t l e ' ) ; 
 
         c o n s t   j o b F o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b A r t i c l e F o r m ' ) ; 
 
         
 
         i f   ( f o r m   & &   f o r m T i t l e   & &   j o b F o r m )   { 
 
                 f o r m . s t y l e . d i s p l a y   =   ' b l o c k ' ; 
 
                 f o r m T i t l e . t e x t C o n t e n t   =   ' A d d   N e w   J o b / I n t e r n s h i p ' ; 
 
                 j o b F o r m . r e s e t ( ) ; 
 
                 e d i t i n g J o b I d   =   n u l l ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   c a n c e l J o b F o r m ( )   { 
 
         c o n s t   f o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b F o r m ' ) ; 
 
         i f   ( f o r m )   { 
 
                 f o r m . s t y l e . d i s p l a y   =   ' n o n e ' ; 
 
                 e d i t i n g J o b I d   =   n u l l ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   h a n d l e J o b F o r m S u b m i t ( e v e n t )   { 
 
         e v e n t . p r e v e n t D e f a u l t ( ) ; 
 
         
 
         c o n s t   f o r m D a t a   =   n e w   F o r m D a t a ( e v e n t . t a r g e t ) ; 
 
         c o n s t   j o b D a t a   =   { 
 
                 i d :   e d i t i n g J o b I d   | |   g e n e r a t e J o b I d ( ) , 
 
                 t i t l e :   f o r m D a t a . g e t ( ' t i t l e ' ) , 
 
                 c o m p a n y :   f o r m D a t a . g e t ( ' c o m p a n y ' ) , 
 
                 t y p e :   f o r m D a t a . g e t ( ' t y p e ' ) , 
 
                 l o c a t i o n :   f o r m D a t a . g e t ( ' l o c a t i o n ' ) , 
 
                 s a l a r y :   f o r m D a t a . g e t ( ' s a l a r y ' ) , 
 
                 e x p e r i e n c e :   f o r m D a t a . g e t ( ' e x p e r i e n c e ' ) , 
 
                 d e s c r i p t i o n :   f o r m D a t a . g e t ( ' d e s c r i p t i o n ' ) , 
 
                 r e q u i r e m e n t s :   f o r m D a t a . g e t ( ' r e q u i r e m e n t s ' ) . s p l i t ( ' \ n ' ) . f i l t e r ( r   = >   r . t r i m ( ) ) , 
 
                 s k i l l s :   f o r m D a t a . g e t ( ' s k i l l s ' ) . s p l i t ( ' , ' ) . m a p ( s   = >   s . t r i m ( ) ) . f i l t e r ( s   = >   s ) , 
 
                 c r e a t e d A t :   e d i t i n g J o b I d   ?   j o b D a t a b a s e . f i n d ( j   = >   j . i d   = = =   e d i t i n g J o b I d ) ? . c r e a t e d A t   | |   n e w   D a t e ( ) . t o I S O S t r i n g ( )   :   n e w   D a t e ( ) . t o I S O S t r i n g ( ) 
 
         } ; 
 
         
 
         i f   ( e d i t i n g J o b I d )   { 
 
                 / /   U p d a t e   e x i s t i n g   j o b 
 
                 c o n s t   i n d e x   =   j o b D a t a b a s e . f i n d I n d e x ( j   = >   j . i d   = = =   e d i t i n g J o b I d ) ; 
 
                 i f   ( i n d e x   ! = =   - 1 )   { 
 
                         j o b D a t a b a s e [ i n d e x ]   =   j o b D a t a ; 
 
                         s h o w N o t i f i c a t i o n ( ' J o b   u p d a t e d   s u c c e s s f u l l y ! ' ,   ' s u c c e s s ' ) ; 
 
                 } 
 
         }   e l s e   { 
 
                 / /   A d d   n e w   j o b 
 
                 j o b D a t a b a s e . u n s h i f t ( j o b D a t a ) ; 
 
                 s h o w N o t i f i c a t i o n ( ' J o b   a d d e d   s u c c e s s f u l l y ! ' ,   ' s u c c e s s ' ) ; 
 
         } 
 
         
 
         / /   S a v e   t o   l o c a l S t o r a g e 
 
         s a v e J o b s T o S t o r a g e ( ) ; 
 
         
 
         / /   R e f r e s h   t h e   j o b   l i s t   a n d   m a i n   p a g e 
 
         r e f r e s h J o b L i s t ( ) ; 
 
         u p d a t e M a i n J o b D i s p l a y ( ) ; 
 
         
 
         / /   R e s e t   f o r m 
 
         c a n c e l J o b F o r m ( ) ; 
 
 } 
 
 
 
 f u n c t i o n   g e n e r a t e J o b I d ( )   { 
 
         r e t u r n   ' j o b - '   +   D a t e . n o w ( )   +   ' - '   +   M a t h . r a n d o m ( ) . t o S t r i n g ( 3 6 ) . s u b s t r ( 2 ,   9 ) ; 
 
 } 
 
 
 
 f u n c t i o n   r e f r e s h J o b L i s t ( )   { 
 
         c o n s t   c o n t a i n e r   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b L i s t C o n t a i n e r ' ) ; 
 
         i f   ( ! c o n t a i n e r )   r e t u r n ; 
 
         
 
         i f   ( j o b D a t a b a s e . l e n g t h   = = =   0 )   { 
 
                 c o n t a i n e r . i n n e r H T M L   =   ' < p > N o   j o b s   f o u n d .   A d d   y o u r   f i r s t   j o b ! < / p > ' ; 
 
                 r e t u r n ; 
 
         } 
 
         
 
         c o n t a i n e r . i n n e r H T M L   =   j o b D a t a b a s e . m a p ( j o b   = >   ` 
 
                 < d i v   c l a s s = " j o b - i t e m - a d m i n " > 
 
                         < d i v   c l a s s = " j o b - i t e m - h e a d e r " > 
 
                                 < d i v > 
 
                                         < h 4   c l a s s = " j o b - i t e m - t i t l e " > $ { j o b . t i t l e } < / h 4 > 
 
                                         < d i v   c l a s s = " j o b - i t e m - m e t a " > 
 
                                                 < s p a n > < s t r o n g > C o m p a n y : < / s t r o n g >   $ { j o b . c o m p a n y } < / s p a n > 
 
                                                 < s p a n > < s t r o n g > T y p e : < / s t r o n g >   < s p a n   c l a s s = " t y p e - b a d g e   $ { j o b . t y p e . t o L o w e r C a s e ( ) . r e p l a c e ( '   ' ,   ' - ' ) } " > $ { j o b . t y p e } < / s p a n > < / s p a n > 
 
                                                 < s p a n > < s t r o n g > L o c a t i o n : < / s t r o n g >   $ { j o b . l o c a t i o n } < / s p a n > 
 
                                                 < s p a n > < s t r o n g > S a l a r y : < / s t r o n g >   $ { j o b . s a l a r y } < / s p a n > 
 
                                                 < s p a n > < s t r o n g > C r e a t e d : < / s t r o n g >   $ { f o r m a t D a t e ( j o b . c r e a t e d A t ) } < / s p a n > 
 
                                         < / d i v > 
 
                                 < / d i v > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " j o b - i t e m - c o n t e n t " > 
 
                                 $ { j o b . d e s c r i p t i o n } 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " j o b - i t e m - a c t i o n s " > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - p r i m a r y "   o n c l i c k = " e d i t J o b ( ' $ { j o b . i d } ' ) " > E d i t < / b u t t o n > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - o u t l i n e "   o n c l i c k = " v i e w J o b ( ' $ { j o b . i d } ' ) " > V i e w < / b u t t o n > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - s e c o n d a r y "   o n c l i c k = " d e l e t e J o b ( ' $ { j o b . i d } ' ) " > D e l e t e < / b u t t o n > 
 
                         < / d i v > 
 
                 < / d i v > 
 
         ` ) . j o i n ( ' ' ) ; 
 
 } 
 
 
 
 f u n c t i o n   e d i t J o b ( j o b I d )   { 
 
         c o n s t   j o b   =   j o b D a t a b a s e . f i n d ( j   = >   j . i d   = = =   j o b I d ) ; 
 
         i f   ( ! j o b )   r e t u r n ; 
 
         
 
         e d i t i n g J o b I d   =   j o b I d ; 
 
         
 
         / /   P o p u l a t e   f o r m 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b T i t l e ' ) . v a l u e   =   j o b . t i t l e ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b C o m p a n y ' ) . v a l u e   =   j o b . c o m p a n y ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b T y p e ' ) . v a l u e   =   j o b . t y p e ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b L o c a t i o n ' ) . v a l u e   =   j o b . l o c a t i o n ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b S a l a r y ' ) . v a l u e   =   j o b . s a l a r y ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b E x p e r i e n c e ' ) . v a l u e   =   j o b . e x p e r i e n c e ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b D e s c r i p t i o n ' ) . v a l u e   =   j o b . d e s c r i p t i o n ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b R e q u i r e m e n t s ' ) . v a l u e   =   j o b . r e q u i r e m e n t s . j o i n ( ' \ n ' ) ; 
 
         d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b S k i l l s ' ) . v a l u e   =   j o b . s k i l l s . j o i n ( ' ,   ' ) ; 
 
         
 
         / /   S h o w   f o r m 
 
         c o n s t   f o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b F o r m ' ) ; 
 
         c o n s t   f o r m T i t l e   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b F o r m T i t l e ' ) ; 
 
         
 
         i f   ( f o r m   & &   f o r m T i t l e )   { 
 
                 f o r m . s t y l e . d i s p l a y   =   ' b l o c k ' ; 
 
                 f o r m T i t l e . t e x t C o n t e n t   =   ' E d i t   J o b / I n t e r n s h i p ' ; 
 
                 f o r m . s c r o l l I n t o V i e w ( {   b e h a v i o r :   ' s m o o t h '   } ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   v i e w J o b ( j o b I d )   { 
 
         c o n s t   j o b   =   j o b D a t a b a s e . f i n d ( j   = >   j . i d   = = =   j o b I d ) ; 
 
         i f   ( ! j o b )   r e t u r n ; 
 
         
 
         c o n s t   m o d a l   =   d o c u m e n t . c r e a t e E l e m e n t ( ' d i v ' ) ; 
 
         m o d a l . c l a s s N a m e   =   ' m o d a l   j o b - p r e v i e w - m o d a l ' ; 
 
         m o d a l . i n n e r H T M L   =   ` 
 
                 < d i v   c l a s s = " m o d a l - c o n t e n t " > 
 
                         < s p a n   c l a s s = " c l o s e "   o n c l i c k = " c l o s e M o d a l ( ' j o b P r e v i e w M o d a l ' ) " > & t i m e s ; < / s p a n > 
 
                         < h 2 > $ { j o b . t i t l e } < / h 2 > 
 
                         < d i v   c l a s s = " j o b - p r e v i e w - m e t a " > 
 
                                 < s p a n > < s t r o n g > C o m p a n y : < / s t r o n g >   $ { j o b . c o m p a n y } < / s p a n > 
 
                                 < s p a n > < s t r o n g > T y p e : < / s t r o n g >   < s p a n   c l a s s = " t y p e - b a d g e   $ { j o b . t y p e . t o L o w e r C a s e ( ) . r e p l a c e ( '   ' ,   ' - ' ) } " > $ { j o b . t y p e } < / s p a n > < / s p a n > 
 
                                 < s p a n > < s t r o n g > L o c a t i o n : < / s t r o n g >   $ { j o b . l o c a t i o n } < / s p a n > 
 
                                 < s p a n > < s t r o n g > S a l a r y : < / s t r o n g >   $ { j o b . s a l a r y } < / s p a n > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " j o b - p r e v i e w - c o n t e n t " > 
 
                                 < p > < s t r o n g > D e s c r i p t i o n : < / s t r o n g > < / p > 
 
                                 < p > $ { j o b . d e s c r i p t i o n } < / p > 
 
                                 < p > < s t r o n g > R e q u i r e m e n t s : < / s t r o n g > < / p > 
 
                                 < u l > 
 
                                         $ { j o b . r e q u i r e m e n t s . m a p ( r e q   = >   ` < l i > $ { r e q } < / l i > ` ) . j o i n ( ' ' ) } 
 
                                 < / u l > 
 
                                 < p > < s t r o n g > S k i l l s : < / s t r o n g > < / p > 
 
                                 < d i v   c l a s s = " s k i l l s - t a g s " > 
 
                                         $ { j o b . s k i l l s . m a p ( s k i l l   = >   ` < s p a n   c l a s s = " s k i l l - t a g " > $ { s k i l l } < / s p a n > ` ) . j o i n ( ' ' ) } 
 
                                 < / d i v > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " m o d a l - a c t i o n s " > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - s e c o n d a r y "   o n c l i c k = " c l o s e M o d a l ( ' j o b P r e v i e w M o d a l ' ) " > C l o s e < / b u t t o n > 
 
                         < / d i v > 
 
                 < / d i v > 
 
         ` ; 
 
         m o d a l . i d   =   ' j o b P r e v i e w M o d a l ' ; 
 
         d o c u m e n t . b o d y . a p p e n d C h i l d ( m o d a l ) ; 
 
         o p e n M o d a l ( ' j o b P r e v i e w M o d a l ' ) ; 
 
 } 
 
 
 
 f u n c t i o n   d e l e t e J o b ( j o b I d )   { 
 
         i f   ( c o n f i r m ( ' A r e   y o u   s u r e   y o u   w a n t   t o   d e l e t e   t h i s   j o b ? ' ) )   { 
 
                 j o b D a t a b a s e   =   j o b D a t a b a s e . f i l t e r ( j   = >   j . i d   ! = =   j o b I d ) ; 
 
                 s a v e J o b s T o S t o r a g e ( ) ; 
 
                 r e f r e s h J o b L i s t ( ) ; 
 
                 u p d a t e M a i n J o b D i s p l a y ( ) ; 
 
                 s h o w N o t i f i c a t i o n ( ' J o b   d e l e t e d   s u c c e s s f u l l y ! ' ,   ' s u c c e s s ' ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   l o a d J o b s F r o m S t o r a g e ( )   { 
 
         c o n s t   s t o r e d   =   l o c a l S t o r a g e . g e t I t e m ( ' e l g o n T e c h J o b s ' ) ; 
 
         i f   ( s t o r e d )   { 
 
                 t r y   { 
 
                         j o b D a t a b a s e   =   J S O N . p a r s e ( s t o r e d ) ; 
 
                 }   c a t c h   ( e )   { 
 
                         c o n s o l e . e r r o r ( ' E r r o r   l o a d i n g   j o b s   f r o m   s t o r a g e : ' ,   e ) ; 
 
                         j o b D a t a b a s e   =   [ ] ; 
 
                 } 
 
         } 
 
         
 
         / /   I f   n o   s t o r e d   j o b s ,   i n i t i a l i z e   w i t h   d e f a u l t   j o b s 
 
         i f   ( j o b D a t a b a s e . l e n g t h   = = =   0 )   { 
 
                 i n i t i a l i z e D e f a u l t J o b s ( ) ; 
 
         } 
 
         
 
         / /   U p d a t e   m a i n   d i s p l a y 
 
         u p d a t e M a i n J o b D i s p l a y ( ) ; 
 
 } 
 
 
 
 f u n c t i o n   s a v e J o b s T o S t o r a g e ( )   { 
 
         t r y   { 
 
                 l o c a l S t o r a g e . s e t I t e m ( ' e l g o n T e c h J o b s ' ,   J S O N . s t r i n g i f y ( j o b D a t a b a s e ) ) ; 
 
         }   c a t c h   ( e )   { 
 
                 c o n s o l e . e r r o r ( ' E r r o r   s a v i n g   j o b s   t o   s t o r a g e : ' ,   e ) ; 
 
                 s h o w N o t i f i c a t i o n ( ' E r r o r   s a v i n g   j o b s .   P l e a s e   t r y   a g a i n . ' ,   ' e r r o r ' ) ; 
 
         } 
 
 } 
 
 
 
 f u n c t i o n   i n i t i a l i z e D e f a u l t J o b s ( )   { 
 
         j o b D a t a b a s e   =   [ 
 
                 { 
 
                         i d :   ' f r o n t e n d - d e v ' , 
 
                         t i t l e :   ' F r o n t e n d   D e v e l o p e r ' , 
 
                         c o m p a n y :   ' T e c h   S o l u t i o n s   L t d ' , 
 
                         t y p e :   ' F u l l - t i m e ' , 
 
                         l o c a t i o n :   ' N a i r o b i ,   K e n y a ' , 
 
                         s a l a r y :   ' K S h   8 0 , 0 0 0   -   1 2 0 , 0 0 0 ' , 
 
                         e x p e r i e n c e :   ' 2 +   y e a r s ' , 
 
                         d e s c r i p t i o n :   ' W e   a r e   l o o k i n g   f o r   a   s k i l l e d   f r o n t e n d   d e v e l o p e r   t o   j o i n   o u r   t e a m   a n d   h e l p   b u i l d   a m a z i n g   u s e r   e x p e r i e n c e s . ' , 
 
                         r e q u i r e m e n t s :   [ 
 
                                 ' 2 +   y e a r s   e x p e r i e n c e   i n   f r o n t e n d   d e v e l o p m e n t ' , 
 
                                 ' P r o f i c i e n c y   i n   H T M L ,   C S S ,   J a v a S c r i p t ' , 
 
                                 ' E x p e r i e n c e   w i t h   R e a c t . j s   o r   V u e . j s ' , 
 
                                 ' K n o w l e d g e   o f   r e s p o n s i v e   d e s i g n ' , 
 
                                 ' G i t   v e r s i o n   c o n t r o l   e x p e r i e n c e ' 
 
                         ] , 
 
                         s k i l l s :   [ ' H T M L / C S S ' ,   ' J a v a S c r i p t ' ,   ' R e a c t . j s ' ,   ' V u e . j s ' ,   ' G i t ' ] , 
 
                         c r e a t e d A t :   ' 2 0 2 4 - 0 1 - 1 0 T 0 9 : 0 0 : 0 0 Z ' 
 
                 } , 
 
                 { 
 
                         i d :   ' w e b - i n t e r n ' , 
 
                         t i t l e :   ' W e b   D e v e l o p m e n t   I n t e r n ' , 
 
                         c o m p a n y :   ' D i g i t a l   A g e n c y ' , 
 
                         t y p e :   ' I n t e r n s h i p ' , 
 
                         l o c a t i o n :   ' R e m o t e ' , 
 
                         s a l a r y :   ' K S h   1 5 , 0 0 0   -   2 5 , 0 0 0 ' , 
 
                         e x p e r i e n c e :   ' E n t r y   l e v e l ' , 
 
                         d e s c r i p t i o n :   ' G r e a t   o p p o r t u n i t y   f o r   s t u d e n t s   t o   g a i n   r e a l - w o r l d   e x p e r i e n c e   i n   w e b   d e v e l o p m e n t . ' , 
 
                         r e q u i r e m e n t s :   [ 
 
                                 ' C u r r e n t l y   e n r o l l e d   i n   c o m p u t e r   s c i e n c e   o r   r e l a t e d   f i e l d ' , 
 
                                 ' B a s i c   k n o w l e d g e   o f   H T M L ,   C S S ,   J a v a S c r i p t ' , 
 
                                 ' E a g e r n e s s   t o   l e a r n ' , 
 
                                 ' G o o d   c o m m u n i c a t i o n   s k i l l s ' 
 
                         ] , 
 
                         s k i l l s :   [ ' H T M L / C S S ' ,   ' J a v a S c r i p t ' ,   ' G i t ' ] , 
 
                         c r e a t e d A t :   ' 2 0 2 4 - 0 1 - 1 2 T 1 4 : 3 0 : 0 0 Z ' 
 
                 } , 
 
                 { 
 
                         i d :   ' g r a p h i c - d e s i g n e r ' , 
 
                         t i t l e :   ' G r a p h i c   D e s i g n e r ' , 
 
                         c o m p a n y :   ' C r e a t i v e   S t u d i o ' , 
 
                         t y p e :   ' F u l l - t i m e ' , 
 
                         l o c a t i o n :   ' N a i r o b i ,   K e n y a ' , 
 
                         s a l a r y :   ' K S h   5 0 , 0 0 0   -   8 0 , 0 0 0 ' , 
 
                         e x p e r i e n c e :   ' 1 +   y e a r s ' , 
 
                         d e s c r i p t i o n :   ' J o i n   o u r   c r e a t i v e   t e a m   t o   d e s i g n   s t u n n i n g   v i s u a l s   f o r   v a r i o u s   c l i e n t s   a n d   p r o j e c t s . ' , 
 
                         r e q u i r e m e n t s :   [ 
 
                                 ' P o r t f o l i o   d e m o n s t r a t i n g   d e s i g n   s k i l l s ' , 
 
                                 ' P r o f i c i e n c y   i n   A d o b e   C r e a t i v e   S u i t e ' , 
 
                                 ' U n d e r s t a n d i n g   o f   d e s i g n   p r i n c i p l e s ' , 
 
                                 ' E x p e r i e n c e   w i t h   p r i n t   a n d   d i g i t a l   m e d i a ' 
 
                         ] , 
 
                         s k i l l s :   [ ' A d o b e   P h o t o s h o p ' ,   ' A d o b e   I l l u s t r a t o r ' ,   ' A d o b e   I n D e s i g n ' ,   ' D e s i g n   P r i n c i p l e s ' ] , 
 
                         c r e a t e d A t :   ' 2 0 2 4 - 0 1 - 1 5 T 1 1 : 4 5 : 0 0 Z ' 
 
                 } 
 
         ] ; 
 
         
 
         s a v e J o b s T o S t o r a g e ( ) ; 
 
 } 
 
 
 
 f u n c t i o n   u p d a t e M a i n J o b D i s p l a y ( )   { 
 
         c o n s t   j o b G r i d   =   d o c u m e n t . q u e r y S e l e c t o r ( ' . j o b s - g r i d ' ) ; 
 
         i f   ( ! j o b G r i d )   r e t u r n ; 
 
         
 
         / /   G e t   a l l   j o b s 
 
         c o n s t   d i s p l a y J o b s   =   j o b D a t a b a s e ; 
 
         
 
         i f   ( d i s p l a y J o b s . l e n g t h   = = =   0 )   { 
 
                 j o b G r i d . i n n e r H T M L   =   ' < p > N o   j o b s   a v a i l a b l e .   C h e c k   b a c k   l a t e r ! < / p > ' ; 
 
                 r e t u r n ; 
 
         } 
 
         
 
         j o b G r i d . i n n e r H T M L   =   d i s p l a y J o b s . m a p ( j o b   = >   ` 
 
                 < d i v   c l a s s = " j o b - c a r d " > 
 
                         < d i v   c l a s s = " j o b - h e a d e r " > 
 
                                 < h 3 > $ { j o b . t i t l e } < / h 3 > 
 
                                 < s p a n   c l a s s = " j o b - t y p e " > $ { j o b . t y p e } < / s p a n > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " j o b - c o m p a n y " > 
 
                                 < s t r o n g > $ { j o b . c o m p a n y } < / s t r o n g > 
 
                                 < s p a n   c l a s s = " j o b - l o c a t i o n " > $ { j o b . l o c a t i o n } < / s p a n > 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " j o b - d e t a i l s " > 
 
                                 < d i v   c l a s s = " j o b - s a l a r y " > $ { j o b . s a l a r y } < / d i v > 
 
                                 < d i v   c l a s s = " j o b - e x p e r i e n c e " > $ { j o b . e x p e r i e n c e } < / d i v > 
 
                         < / d i v > 
 
                         < p   c l a s s = " j o b - d e s c r i p t i o n " > $ { j o b . d e s c r i p t i o n } < / p > 
 
                         < d i v   c l a s s = " j o b - s k i l l s " > 
 
                                 $ { j o b . s k i l l s . m a p ( s k i l l   = >   ` < s p a n   c l a s s = " s k i l l - t a g " > $ { s k i l l } < / s p a n > ` ) . j o i n ( ' ' ) } 
 
                         < / d i v > 
 
                         < d i v   c l a s s = " j o b - a c t i o n s " > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - p r i m a r y "   o n c l i c k = " a p p l y J o b ( ' $ { j o b . i d } ' ) " > A p p l y   N o w < / b u t t o n > 
 
                                 < b u t t o n   c l a s s = " b t n   b t n - o u t l i n e "   o n c l i c k = " v i e w J o b D e t a i l s ( ' $ { j o b . i d } ' ) " > V i e w   D e t a i l s < / b u t t o n > 
 
                         < / d i v > 
 
                 < / d i v > 
 
         ` ) . j o i n ( ' ' ) ; 
 
 } 
 
 
 
 / /   S e t   u p   j o b   f o r m   s u b m i s s i o n 
 
 f u n c t i o n   s e t u p J o b F o r m ( )   { 
 
         c o n s t   j o b F o r m   =   d o c u m e n t . g e t E l e m e n t B y I d ( ' j o b A r t i c l e F o r m ' ) ; 
 
         i f   ( j o b F o r m )   { 
 
                 j o b F o r m . a d d E v e n t L i s t e n e r ( ' s u b m i t ' ,   h a n d l e J o b F o r m S u b m i t ) ; 
 
         } 
 
 } 
 
 