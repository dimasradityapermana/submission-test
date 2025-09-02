// Hamburger
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// About Me Section
const statsData = [
    { number: 4, label: 'Projects Completed' },
    { number: 0, label: 'Happy Collaboration' },
    { number: 1, label: 'Years Experience' },
    { number: 1, label: 'Awards Won' }
];

function populateStats() {
    const statsContainer = document.getElementById('statsContainer');
    statsContainer.innerHTML = '';
    statsData.forEach((stat) => {
        const statCard = document.createElement('div');
        statCard.className = 'stat-card';
        statCard.innerHTML = `
            <span class="stat-number" data-target="${stat.number}">0</span>
            <span class="stat-label">${stat.label}</span>
        `;
        statsContainer.appendChild(statCard);
    });
    if (typeof window.animateStats === 'function') {
        window.animateStats();
    }
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        stat.textContent = '0';
        let target = stat.getAttribute('data-target');
        target = Number(target);
        if (!isNaN(target) && target > 0) {
            stat.dataset.animated = 'true';
            animateNumber(stat, target);
        } else {
            stat.textContent = '0';
        }
    });
}

function animateNumber(element, target) {
    let current = 0;
    let increment = Math.max(1, Math.floor(target / 100));
    if (target < 100) increment = 1;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = current;
        }
    }, 20);
}

// Experience
const timelineData = [
    {
        position: 'UI/UX Designer',
        company: 'E-Room FT',
        period: '2025',
        description: 'Worked on wireframing and prototyping using User-Centered Design (UCD) principles. Collaborated with stakeholders to gather requirements and iteratively improved designs.'
    },
    {
        position: 'UI/UX Designer',
        company: 'Aringo Computer',
        period: '2025',
        description: 'Implemented User-Centered Design (UCD) for best user experience. Assisted in UI design projects, created wireframes and prototypes.'
    },
    {
        position: 'Laboratory Assistant',
        company: 'Operation System',
        period: '2025',
        description: 'Assisted in UI design projects and learned fundamental design principles. Created wireframes, prototypes, and contributed to the company\'s design documentation.'
    },
    {
        position: 'UI/UX Designer',
        company: 'Koruko',
        period: '2024',
        description: 'Served as UI/UX Designer for the Koruko buy-and-sell website used at the Informatics Expo. Responsible for designing intuitive interfaces, conducting user research, and ensuring optimal user experience throughout the event.'
    },
    {
        position: 'Web Developer',
        company: "Dim's Stationery",
        period: '2024',
        description: 'Personal project using HTML, CSS, JavaScript, and PHP. Developed a stationery e-commerce website with custom features for product management and user authentication.'
    },
];

function populateTimeline() {
    const timelineContainer = document.getElementById('timelineContainer');
    
    timelineData.forEach((item) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-position">${item.position}</div>
                <div class="timeline-company">${item.company}</div>
                <div class="timeline-period">${item.period}</div>
                <div class="timeline-description">${item.description}</div>
            </div>
        `;
        timelineContainer.appendChild(timelineItem);
    });
}

// Projects
const portfolioData = [
    {
        title: 'E-Room FT',
        category: 'UI/UX',
        filter: 'ui-design',
        description: 'Complete redesign of an online learning platform with focus on user experience and accessibility.',
        tech: ['Figma'],
        image: '🎓',
        links: ['Figma', 'Manual Book', 'Website', 'HKI']
    },
    {
        title: 'Aringo Computer',
        category: 'UI/UX',
        filter: 'ui-design',
        description: 'Complete redesign of an online learning platform with focus on user experience and accessibility.',
        tech: ['Figma'],
        image: '💻',
        links: ['Figma']
    },
    {
        title: 'Koruko',
        category: 'Web Design',
        filter: 'web-design',
        description: 'Complete redesign of an online learning platform with focus on user experience and accessibility.',
        tech: ['Figma', 'HTML', 'CSS', 'JavaScript', 'PHP'],
        image: '🏢',
        links: ['Figma', 'Website']
    },
    {
        title: "Dim's Stationery",
        category: 'UI/UX',
        filter: 'web-design',
        description: 'Complete redesign of an online learning platform with focus on user experience and accessibility.',
        tech: ['Canva', 'HTML', "CSS", "JavaScript", 'PHP'],
        image: '🖊️',
        links: ['Figma', 'Website']
    },
];

function populatePortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    portfolioGrid.innerHTML = '';
    portfolioData.forEach((item) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.classList.add('portfolio-item');
        portfolioItem.classList.add(item.filter);
        portfolioItem.innerHTML = `
            <div class="portfolio-image">${item.image}</div>
            <div class="portfolio-content">
                <h3 class="portfolio-title">${item.title}</h3>
                <div class="portfolio-category">${item.category}</div>
                <p class="portfolio-description">${item.description}</p>
                <div class="portfolio-tech">
                    ${item.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="portfolio-links">
                    ${item.links.map(link => `<a href="#" class="portfolio-link">${link}</a>`).join('')}
                </div>
            </div>
        `;
        portfolioGrid.appendChild(portfolioItem);
    });
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.style.display = 'block';
        item.style.opacity = '1';
        item.style.animation = '';
    });
    if (typeof window.initPortfolioFilters === 'function') {
        window.initPortfolioFilters();
    }
}

function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.onclick = function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    item.style.animation = '';
                    setTimeout(() => {
                        item.style.animation = 'fadeInUp 0.5s ease';
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.display = 'none';
                    item.style.animation = '';
                    item.style.opacity = '0';
                }
            });
        };
    });
    window.initPortfolioFilters = initPortfolioFilters;
}

// Skills
const skillsData = [
    {
        category: 'Tools',
        icon: '🎨',
        skills: ['Figma', 'Canva', 'draw.io']
    },
    {
        category: 'Frontend',
        icon: '💻',
        skills: ['HTML', 'CSS', 'JavaScript']
    },
    {
        category: 'UX Research',
        icon: '🔍',
        skills: ['User Interviews', 'Usability Testing', 'Wireframing', 'Prototyping', 'User Centered Design']
    },
    {
        category: 'Collaboration',
        icon: '🤝',
        skills: ['Notion', 'Apple Notes']
    }
];

function populateSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    
    skillsData.forEach((category) => {
        const skillCategory = document.createElement('div');
        skillCategory.className = 'skill-category';
        skillCategory.innerHTML = `
            <div class="skill-icon">${category.icon}</div>
            <h3>${category.category}</h3>
            <div class="skill-list">
                ${category.skills.map(skill => `<span class="skill-item">${skill}</span>`).join('')}
            </div>
        `;
        skillsGrid.appendChild(skillCategory);
    });
}

// Contact
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const fullName = formData.get('fullName');
        const email = formData.get('email');
        const company = formData.get('company');
        const project = formData.get('project');
        const message = formData.get('message');

        if (!fullName || !email || !project || !message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        contactForm.reset();
    });
}

// Animasi
document.addEventListener('DOMContentLoaded', function() {
    window.animateStats = animateStats;
    populateStats();
    populateTimeline();
    populatePortfolio();
    populateSkills();
    populateTestimonials();
    populateRecentWork();
    populateSkillTags();

    initPortfolioFilters();
    initTestimonialControls();
    initContactForm();
    initScrollAnimations();
    initHeaderScrollEffect();
    initThemeToggle();
    initLazyLoading();

});
