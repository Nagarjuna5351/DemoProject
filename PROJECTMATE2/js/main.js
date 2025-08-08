// ProjectMate - Main JavaScript File

// Global variables
let currentUser = null;
let users = [];
let projects = [];

// Available domains and skills
const DOMAINS = [
    'Web Development',
    'Mobile Development',
    'AI & Machine Learning',
    'Data Science',
    'Blockchain',
    'IoT',
    'Game Development',
    'DevOps',
    'UI/UX Design',
    'Cybersecurity'
];

const SKILLS = [
    'JavaScript', 'Python', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Rust',
    'React', 'Vue.js', 'Angular', 'Node.js', 'Express', 'Django', 'Flask',
    'HTML', 'CSS', 'Sass', 'TypeScript', 'GraphQL', 'REST API',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase',
    'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
    'Git', 'GitHub', 'CI/CD', 'Jenkins', 'Travis CI',
    'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy',
    'React Native', 'Flutter', 'Ionic', 'Xamarin',
    'Unity', 'Unreal Engine', 'Godot',
    'Figma', 'Adobe XD', 'Sketch', 'InVision',
    'Linux', 'Windows', 'macOS',
    'Agile', 'Scrum', 'Kanban', 'JIRA', 'Trello'
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadData();
});

// Initialize the application
function initializeApp() {
    // Initialize dummy data if localStorage is empty
    if (!localStorage.getItem('projectMate_users')) {
        initializeDummyData();
    }
    
    // Load data from localStorage
    loadData();
    
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('projectMate_currentUser');
    if (loggedInUser) {
        currentUser = JSON.parse(loggedInUser);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Mobile navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for anchor links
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

    // Form submissions
    setupFormListeners();
}

// Setup form event listeners
function setupFormListeners() {
    // Registration form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }

    // Project posting form
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', handleProjectPosting);
    }

    // Skills selection
    setupSkillsSelection();
}

// Load data from localStorage
function loadData() {
    try {
        const usersData = localStorage.getItem('projectMate_users');
        const projectsData = localStorage.getItem('projectMate_projects');
        
        users = usersData ? JSON.parse(usersData) : [];
        projects = projectsData ? JSON.parse(projectsData) : [];
    } catch (error) {
        console.error('Error loading data:', error);
        users = [];
        projects = [];
    }
}

// Save data to localStorage
function saveData() {
    try {
        localStorage.setItem('projectMate_users', JSON.stringify(users));
        localStorage.setItem('projectMate_projects', JSON.stringify(projects));
    } catch (error) {
        console.error('Error saving data:', error);
    }
}

// Initialize dummy data for testing
function initializeDummyData() {
    const dummyUsers = [
        {
            id: '1',
            name: 'Sarah Johnson',
            email: 'sarah@example.com',
            domain: 'Web Development',
            skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
            bio: 'Full-stack developer with 3 years of experience. Passionate about creating user-friendly web applications.',
            avatar: 'SJ'
        },
        {
            id: '2',
            name: 'Michael Chen',
            email: 'michael@example.com',
            domain: 'AI & Machine Learning',
            skills: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas'],
            bio: 'ML engineer specializing in computer vision and natural language processing.',
            avatar: 'MC'
        },
        {
            id: '3',
            name: 'Emily Rodriguez',
            email: 'emily@example.com',
            domain: 'Mobile Development',
            skills: ['React Native', 'JavaScript', 'Firebase', 'Git'],
            bio: 'Mobile app developer with expertise in cross-platform development.',
            avatar: 'ER'
        },
        {
            id: '4',
            name: 'David Kim',
            email: 'david@example.com',
            domain: 'Blockchain',
            skills: ['Solidity', 'JavaScript', 'Web3.js', 'Ethereum'],
            bio: 'Blockchain developer focused on DeFi and smart contract development.',
            avatar: 'DK'
        }
    ];

    const dummyProjects = [
        {
            id: '1',
            title: 'E-commerce Platform',
            description: 'Building a modern e-commerce platform with React and Node.js. Looking for frontend and backend developers.',
            domain: 'Web Development',
            requiredSkills: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
            teamSize: 4,
            currentMembers: 2,
            postedBy: '1',
            applicants: []
        },
        {
            id: '2',
            title: 'AI Chatbot Assistant',
            description: 'Developing an intelligent chatbot using natural language processing. Need ML engineers and Python developers.',
            domain: 'AI & Machine Learning',
            requiredSkills: ['Python', 'TensorFlow', 'NLP', 'API Development'],
            teamSize: 3,
            currentMembers: 1,
            postedBy: '2',
            applicants: []
        },
        {
            id: '3',
            title: 'Fitness Tracking App',
            description: 'Creating a mobile app for fitness tracking with social features. Looking for mobile developers and UI/UX designers.',
            domain: 'Mobile Development',
            requiredSkills: ['React Native', 'Firebase', 'UI/UX Design', 'JavaScript'],
            teamSize: 5,
            currentMembers: 2,
            postedBy: '3',
            applicants: []
        }
    ];

    localStorage.setItem('projectMate_users', JSON.stringify(dummyUsers));
    localStorage.setItem('projectMate_projects', JSON.stringify(dummyProjects));
    users = dummyUsers;
    projects = dummyProjects;
}

// Handle user registration
function handleRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userData = {
        id: Date.now().toString(),
        name: formData.get('name'),
        email: formData.get('email'),
        domain: formData.get('domain'),
        skills: getSelectedSkills(),
        bio: formData.get('bio'),
        avatar: generateAvatar(formData.get('name'))
    };

    // Validate form
    if (!validateRegistration(userData)) {
        return;
    }

    // Add user to users array
    users.push(userData);
    saveData();

    // Set as current user
    currentUser = userData;
    localStorage.setItem('projectMate_currentUser', JSON.stringify(currentUser));

    // Show success message
    showMessage('Registration successful! Redirecting to dashboard...', 'success');

    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

// Handle project posting
function handleProjectPosting(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const projectData = {
        id: Date.now().toString(),
        title: formData.get('title'),
        description: formData.get('description'),
        domain: formData.get('domain'),
        requiredSkills: getSelectedSkills(),
        teamSize: parseInt(formData.get('teamSize')),
        currentMembers: 1,
        postedBy: currentUser ? currentUser.id : 'anonymous',
        applicants: []
    };

    // Validate form
    if (!validateProject(projectData)) {
        return;
    }

    // Add project to projects array
    projects.push(projectData);
    saveData();

    // Show success message
    showMessage('Project posted successfully!', 'success');

    // Reset form
    e.target.reset();
    clearSelectedSkills();
}

// Setup skills selection
function setupSkillsSelection() {
    const skillsContainer = document.querySelector('.skills-container');
    if (!skillsContainer) return;

    // Clear existing skills
    skillsContainer.innerHTML = '';

    // Add skill tags
    SKILLS.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        skillTag.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
        skillsContainer.appendChild(skillTag);
    });
}

// Get selected skills
function getSelectedSkills() {
    const selectedSkills = [];
    document.querySelectorAll('.skill-tag.selected').forEach(tag => {
        selectedSkills.push(tag.textContent);
    });
    return selectedSkills;
}

// Clear selected skills
function clearSelectedSkills() {
    document.querySelectorAll('.skill-tag.selected').forEach(tag => {
        tag.classList.remove('selected');
    });
}

// Generate avatar initials
function generateAvatar(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

// Validate registration form
function validateRegistration(userData) {
    if (!userData.name || !userData.email || !userData.domain || userData.skills.length === 0) {
        showMessage('Please fill in all required fields and select at least one skill.', 'error');
        return false;
    }

    if (userData.skills.length < 1) {
        showMessage('Please select at least one skill.', 'error');
        return false;
    }

    return true;
}

// Validate project form
function validateProject(projectData) {
    if (!projectData.title || !projectData.description || !projectData.domain || projectData.requiredSkills.length === 0) {
        showMessage('Please fill in all required fields and select at least one required skill.', 'error');
        return false;
    }

    if (projectData.requiredSkills.length < 1) {
        showMessage('Please select at least one required skill.', 'error');
        return false;
    }

    return true;
}

// Show message
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Remove existing messages
    document.querySelectorAll('.message').forEach(msg => msg.remove());

    // Add new message
    const form = document.querySelector('.form-container');
    if (form) {
        form.insertBefore(messageDiv, form.firstChild);
    } else {
        document.body.insertBefore(messageDiv, document.body.firstChild);
    }

    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Render dashboard
function renderDashboard() {
    const dashboardContainer = document.getElementById('dashboardContent');
    if (!dashboardContainer) return;

    // Update dashboard header
    updateDashboardHeader();

    // Render search section
    renderSearchSection();

    // Render user cards
    renderUserCards();

    // Render project cards
    renderProjectCards();
}

// Update dashboard header
function updateDashboardHeader() {
    const headerTitle = document.getElementById('dashboardTitle');
    const headerSubtitle = document.getElementById('dashboardSubtitle');

    if (currentUser) {
        if (headerTitle) headerTitle.textContent = `Welcome back, ${currentUser.name}!`;
        if (headerSubtitle) headerSubtitle.textContent = 'Find your perfect teammates or post a new project.';
    } else {
        if (headerTitle) headerTitle.textContent = 'ProjectMate Dashboard';
        if (headerSubtitle) headerSubtitle.textContent = 'Browse users and projects to find your perfect team.';
    }
}

// Render search section
function renderSearchSection() {
    const searchSection = document.getElementById('searchSection');
    if (!searchSection) return;

    searchSection.innerHTML = `
        <div class="search-container">
            <div class="search-input">
                <input type="text" id="searchInput" placeholder="Search by name, skills, or domain..." class="form-input">
            </div>
            <button id="searchBtn" class="btn btn-primary">Search</button>
        </div>
        <div class="filter-buttons">
            <button class="filter-btn active" data-domain="all">All</button>
            ${DOMAINS.map(domain => `
                <button class="filter-btn" data-domain="${domain}">${domain}</button>
            `).join('')}
        </div>
    `;

    // Add event listeners
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
}

// Render user cards
function renderUserCards(filteredUsers = null) {
    const usersContainer = document.getElementById('usersContainer');
    if (!usersContainer) return;

    const usersToRender = filteredUsers || users;
    
    if (usersToRender.length === 0) {
        usersContainer.innerHTML = '<p class="text-center">No users found.</p>';
        return;
    }

    usersContainer.innerHTML = usersToRender.map(user => `
        <div class="card user-card" data-user-id="${user.id}">
            <div class="card-header">
                <div class="card-avatar">${user.avatar}</div>
                <div>
                    <div class="card-title">${user.name}</div>
                    <div class="card-subtitle">${user.domain}</div>
                </div>
            </div>
            <div class="card-content">
                <p>${user.bio}</p>
            </div>
            <div class="card-skills">
                ${user.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
            </div>
            <div class="card-actions">
                <button class="btn btn-primary" onclick="viewUserProfile('${user.id}')">View Profile</button>
                <button class="btn btn-outline" onclick="contactUser('${user.id}')">Contact</button>
            </div>
        </div>
    `).join('');
}

// Render project cards
function renderProjectCards(filteredProjects = null) {
    const projectsContainer = document.getElementById('projectsContainer');
    if (!projectsContainer) return;

    const projectsToRender = filteredProjects || projects;
    
    if (projectsToRender.length === 0) {
        projectsContainer.innerHTML = '<p class="text-center">No projects found.</p>';
        return;
    }

    projectsContainer.innerHTML = projectsToRender.map(project => {
        const matchPercentage = currentUser ? calculateMatchPercentage(currentUser.skills, project.requiredSkills) : 0;
        const hasApplied = currentUser && project.applicants.includes(currentUser.id);
        
        return `
            <div class="card project-card" data-project-id="${project.id}">
                ${currentUser && matchPercentage > 0 ? `
                    <div class="match-indicator">You match ${matchPercentage}% of skills</div>
                ` : ''}
                <div class="card-header">
                    <div class="card-avatar">${project.title.charAt(0)}</div>
                    <div>
                        <div class="card-title">${project.title}</div>
                        <div class="card-subtitle">${project.domain} • ${project.currentMembers}/${project.teamSize} members</div>
                    </div>
                </div>
                <div class="card-content">
                    <p>${project.description}</p>
                </div>
                <div class="card-skills">
                    ${project.requiredSkills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                </div>
                <div class="card-actions">
                    <button class="btn ${hasApplied ? 'btn-disabled' : 'btn-success'}" 
                            onclick="applyToProject('${project.id}')" 
                            ${hasApplied ? 'disabled' : ''}>
                        ${hasApplied ? 'Applied' : 'Apply'}
                    </button>
                    <button class="btn btn-outline" onclick="viewProjectDetails('${project.id}')">View Details</button>
                </div>
            </div>
        `;
    }).join('');
}

// Handle search
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').dataset.domain;

    let filteredUsers = users;
    let filteredProjects = projects;

    // Filter by search term
    if (searchTerm) {
        filteredUsers = users.filter(user => 
            user.name.toLowerCase().includes(searchTerm) ||
            user.skills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
            user.domain.toLowerCase().includes(searchTerm)
        );

        filteredProjects = projects.filter(project => 
            project.title.toLowerCase().includes(searchTerm) ||
            project.requiredSkills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
            project.domain.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by domain
    if (activeFilter && activeFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.domain === activeFilter);
        filteredProjects = filteredProjects.filter(project => project.domain === activeFilter);
    }

    renderUserCards(filteredUsers);
    renderProjectCards(filteredProjects);
}

// Handle filter
function handleFilter(e) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Trigger search
    handleSearch();
}

// Calculate match percentage
function calculateMatchPercentage(userSkills, projectSkills) {
    if (!userSkills || !projectSkills) return 0;
    
    const matchingSkills = userSkills.filter(skill => projectSkills.includes(skill));
    return Math.round((matchingSkills.length / projectSkills.length) * 100);
}

// Apply to project
function applyToProject(projectId) {
    if (!currentUser) {
        showMessage('Please register or log in to apply to projects.', 'error');
        return;
    }

    const project = projects.find(p => p.id === projectId);
    if (!project) {
        showMessage('Project not found.', 'error');
        return;
    }

    if (project.applicants.includes(currentUser.id)) {
        showMessage('You have already applied to this project.', 'info');
        return;
    }

    // Add user to applicants
    project.applicants.push(currentUser.id);
    saveData();

    // Update UI
    const applyBtn = document.querySelector(`[data-project-id="${projectId}"] .btn-success`);
    if (applyBtn) {
        applyBtn.textContent = 'Applied';
        applyBtn.classList.remove('btn-success');
        applyBtn.classList.add('btn-disabled');
        applyBtn.disabled = true;
    }

    showMessage('Application submitted successfully!', 'success');
}

// View user profile
function viewUserProfile(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
        showMessage('User not found.', 'error');
        return;
    }

    // Create modal or navigate to profile page
    alert(`Viewing profile of ${user.name}\n\nBio: ${user.bio}\n\nSkills: ${user.skills.join(', ')}`);
}

// Contact user
function contactUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
        showMessage('User not found.', 'error');
        return;
    }

    alert(`Contact ${user.name} at ${user.email}`);
}

// View project details
function viewProjectDetails(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) {
        showMessage('Project not found.', 'error');
        return;
    }

    const poster = users.find(u => u.id === project.postedBy);
    const posterName = poster ? poster.name : 'Unknown';

    alert(`Project: ${project.title}\n\nDescription: ${project.description}\n\nPosted by: ${posterName}\n\nRequired Skills: ${project.requiredSkills.join(', ')}\n\nTeam Size: ${project.currentMembers}/${project.teamSize}`);
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('projectMate_currentUser');
    window.location.href = 'index.html';
}

// Check if we're on dashboard page and render accordingly
if (window.location.pathname.includes('dashboard.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        renderDashboard();
    });
}

// Check if we're on registration page
if (window.location.pathname.includes('register.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Populate domain dropdown
        const domainSelect = document.getElementById('domain');
        if (domainSelect) {
            DOMAINS.forEach(domain => {
                const option = document.createElement('option');
                option.value = domain;
                option.textContent = domain;
                domainSelect.appendChild(option);
            });
        }
    });
}

// Check if we're on project posting page
if (window.location.pathname.includes('post-project.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Populate domain dropdown
        const domainSelect = document.getElementById('domain');
        if (domainSelect) {
            DOMAINS.forEach(domain => {
                const option = document.createElement('option');
                option.value = domain;
                option.textContent = domain;
                domainSelect.appendChild(option);
            });
        }

        // Check if user is logged in
        if (!currentUser) {
            showMessage('Please register or log in to post a project.', 'error');
            // Redirect to registration page
            setTimeout(() => {
                window.location.href = 'register.html';
            }, 2000);
        }
    });
} 