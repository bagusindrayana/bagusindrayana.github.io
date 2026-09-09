let portfolioData = {};

// Load data from JSON
async function loadData() {
    try {
        const response = await fetch('./assets/data.json');
        portfolioData = await response.json();
        initializeApp();
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

// Initialize app after data is loaded
function initializeApp() {
    setupPortfolioModal();
    renderSidebar();
    renderPortfolio();
    setupFilters();
    renderProfile();
}

function setupPortfolioModal() {
    const modal = document.querySelector('#portfolio-modal') || (() => {
        const newModal = document.createElement('div');
        newModal.id = 'portfolio-modal';
        newModal.className = 'portfolio-modal hidden';
        newModal.setAttribute('aria-hidden', 'true');
        newModal.innerHTML = `
            <div class="portfolio-modal-backdrop"></div>
            <div class="portfolio-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title">
                <button type="button" class="portfolio-modal-close" aria-label="Close popup">×</button>
                <div class="portfolio-modal-image">
                    <img src="" alt="">
                </div>
                <div class="portfolio-modal-body">
                    <div class="portfolio-modal-category"></div>
                    <h3 id="portfolio-modal-title"></h3>
                </div>
            </div>
        `;
        document.body.appendChild(newModal);
        return newModal;
    })();

    modal.querySelector('.portfolio-modal-backdrop').addEventListener('click', closePortfolioModal);
    modal.querySelector('.portfolio-modal-close').addEventListener('click', closePortfolioModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closePortfolioModal();
        }
    });
}

function openPortfolioModal(project) {
    const modal = document.querySelector('#portfolio-modal');
    if (!modal) return;

    const img = modal.querySelector('.portfolio-modal-image img');
    const title = modal.querySelector('#portfolio-modal-title');
    const category = modal.querySelector('.portfolio-modal-category');
    const projectLink = modal.querySelector('.portfolio-modal-link');

    img.src = project.image;
    img.alt = project.title;
    title.textContent = project.title;
    category.textContent = project.category.toUpperCase();

    if (project.link) {
        projectLink.href = project.link;
        projectLink.classList.remove('hidden');
        projectLink.setAttribute('aria-label', `Open project ${project.title}`);
    } else {
        projectLink.classList.add('hidden');
        projectLink.removeAttribute('href');
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closePortfolioModal() {
    const modal = document.querySelector('#portfolio-modal');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

// Render sidebar navigation
function renderSidebar() {
    const sidebarLeft = document.querySelector('.sidebar-left');
    sidebarLeft.innerHTML = '';

    let currentType = null;

    portfolioData.categories.forEach(cat => {
        if (cat.type && cat.type !== currentType) {
            currentType = cat.type;
            const heading = document.createElement('h3');
            heading.textContent = currentType === 'kategori' ? 'Category' : 'Type';
            sidebarLeft.appendChild(heading);
        }

        const link = document.createElement('a');
        link.href = '#';
        link.className = 'filter-btn';
        link.setAttribute('data-filter', cat.id);
        link.textContent = cat.label;
        
        if (cat.id === 'all') {
            link.classList.add('active');
        }

        sidebarLeft.appendChild(link);
    });
}

// Render portfolio items
function renderPortfolio() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = '';

    const sections = {};

    // Group projects by section
    portfolioData.projects.forEach(project => {
        if (!sections[project.section]) {
            sections[project.section] = [];
        }
        sections[project.section].push(project);
    });

    // Render each section
    Object.keys(sections).forEach(sectionName => {
        const title = document.createElement('h2');
        title.className = 'section-title';
        title.textContent = sectionName;
        mainContent.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'portfolio-grid';

        sections[sectionName].forEach(project => {
            const item = document.createElement('div');
            item.className = 'portfolio-item';
            item.setAttribute('data-category', project.category);
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `Open ${project.title}`);
            item.innerHTML = `
                <div class="portfolio-image"><img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%;"></div>
                <div class="portfolio-info">
                    <div class="portfolio-title">${project.title}</div>
                    <div class="portfolio-category">${project.category.toUpperCase()}</div>
                </div>
            `;

            item.addEventListener('click', () => openPortfolioModal(project));
            item.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openPortfolioModal(project);
                }
            });

            grid.appendChild(item);
        });

        mainContent.appendChild(grid);
    });
}

// Render profile section
function renderProfile() {
    const profile = portfolioData.profile;
    const profileAvatar = document.querySelector('.profile-avatar');
    const profileName = document.querySelector('.profile-name');
    const profileTitle = document.querySelector('.profile-title');
    const profileBio = document.querySelector('.profile-bio');
    const statItems = document.querySelectorAll('.stat-item');
    const profileLinks = document.querySelector('.profile-links');

    profileAvatar.innerHTML = `<img src="${profile.avatar}" alt="${profile.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
    profileName.textContent = profile.name;
    profileTitle.textContent = profile.title;
    profileBio.textContent = profile.bio;

    // Update stats
    if (profile.stats) {
        if(profile.stats.projects){
            statItems[0].innerHTML = `<span class="stat-label">Projects</span><span class="stat-value">${profile.stats.projects}</span>`;
        }
        
        if(profile.stats.clients){
            statItems[1].innerHTML = `<span class="stat-label">Client</span><span class="stat-value">${profile.stats.clients}</span>`;
        }

        if(profile.stats.years){
            statItems[2].innerHTML = `<span class="stat-label">Years</span><span class="stat-value">${profile.stats.years}</span>`;
        }
        
    }

    // Render links
    profileLinks.innerHTML = '';
    profile.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.textContent = link.label;
        profileLinks.appendChild(a);
    });
}

// Setup filter functionality
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Get the filter value
            const filterValue = btn.getAttribute('data-filter');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all') {
                    item.classList.remove('hidden');
                } else {
                    const itemCategory = item.getAttribute('data-category');
                    if (itemCategory === filterValue) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                }
            });
        });
    });
}

// Load data when page loads
document.addEventListener('DOMContentLoaded', loadData);
