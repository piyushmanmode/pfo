// Admin Dashboard JavaScript with CRUD Operations

// Data storage keys
const STORAGE_KEYS = {
    projects: 'admin_projects',
    blog: 'admin_blog_posts',
    media: 'admin_media_files',
    settings: 'admin_settings'
};

// Current editing item
let currentEditItem = null;
let currentEditType = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!requireAuth()) return;
    
    // Initialize dashboard
    initializeDashboard();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load initial data
    loadDashboardData();
    
    // Show dashboard section by default
    showSection('dashboard');
});

// Initialize dashboard components
function initializeDashboard() {
    // Initialize default data if not exists
    initializeDefaultData();
    
    // Setup file upload handlers
    setupFileUploads();
    
    // Setup form handlers
    setupFormHandlers();
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Sidebar toggle for mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    
    // Modal close handlers
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
}

// Initialize default data
function initializeDefaultData() {
    // Default projects
    if (!localStorage.getItem(STORAGE_KEYS.projects)) {
        const defaultProjects = [
            {
                id: 1,
                title: 'E-commerce Platform',
                description: 'Full-stack e-commerce application with user authentication, payment integration, and admin dashboard.',
                technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                status: 'completed',
                image: '../assets/images/ecom.png',
                liveUrl: '#',
                githubUrl: '#',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                title: 'CI/CD Pipeline',
                description: 'Automated deployment pipeline with Docker containerization and Jenkins integration.',
                technologies: ['Jenkins', 'Docker', 'AWS', 'Terraform'],
                status: 'active',
                image: '../assets/images/cicd.png',
                liveUrl: '#',
                githubUrl: '#',
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                title: 'Data Analytics Dashboard',
                description: 'Interactive dashboard for sales data visualization and predictive analytics.',
                technologies: ['Python', 'Pandas', 'Plotly', 'Streamlit'],
                status: 'completed',
                image: '../assets/images/dataa.png',
                liveUrl: '#',
                githubUrl: '#',
                createdAt: new Date().toISOString()
            },
            {
                id: 4,
                title: 'Task Management App',
                description: 'Collaborative task management application with real-time updates and team features.',
                technologies: ['React', 'Django', 'PostgreSQL', 'WebSocket'],
                status: 'active',
                image: '../assets/images/taskmanagement.png',
                liveUrl: '#',
                githubUrl: '#',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(defaultProjects));
    }
    
    // Default blog posts
    if (!localStorage.getItem(STORAGE_KEYS.blog)) {
        const defaultBlogPosts = [
            {
                id: 1,
                title: 'Building My First Full-Stack E-commerce Application',
                excerpt: 'A comprehensive guide on how I built my first full-stack e-commerce application using React, Node.js, and MongoDB.',
                content: 'Full content of the blog post...',
                category: 'Tutorial',
                tags: ['React', 'Node.js', 'MongoDB', 'Full-Stack'],
                status: 'published',
                readTime: 8,
                image: '../assets/images/blog1.jpg',
                publishDate: '2024-03-15',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                title: 'Docker Containerization: A Beginner\'s Journey',
                excerpt: 'My experience learning Docker and how containerization changed my development workflow.',
                content: 'Full content of the blog post...',
                category: 'DevOps',
                tags: ['Docker', 'DevOps', 'Containers'],
                status: 'published',
                readTime: 5,
                image: '../assets/images/blog2.jpg',
                publishDate: '2024-03-08',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(STORAGE_KEYS.blog, JSON.stringify(defaultBlogPosts));
    }
}

// Show specific section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
    if (activeNavItem) {
        activeNavItem.parentElement.classList.add('active');
    }
    
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
        pageTitle.textContent = sectionName.charAt(0).toUpperCase() + sectionName.slice(1);
    }
    
    // Load section-specific data
    switch (sectionName) {
        case 'projects':
            loadProjectsTable();
            break;
        case 'blog':
            loadBlogTable();
            break;
        case 'media':
            loadMediaGrid();
            break;
        case 'dashboard':
            updateDashboardStats();
            break;
    }
}

// Load dashboard data
function loadDashboardData() {
    updateDashboardStats();
    loadProjectsTable();
    loadBlogTable();
}

// Update dashboard statistics
function updateDashboardStats() {
    const projects = getStoredData(STORAGE_KEYS.projects);
    const blogPosts = getStoredData(STORAGE_KEYS.blog);
    
    document.getElementById('projectCount').textContent = projects.length;
    document.getElementById('blogCount').textContent = blogPosts.length;
    document.getElementById('mediaCount').textContent = '12'; // Static for demo
}

// Load projects table
function loadProjectsTable() {
    const projects = getStoredData(STORAGE_KEYS.projects);
    const tableBody = document.getElementById('projectsTableBody');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    projects.forEach(project => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <img src="${project.image}" alt="${project.title}" onerror="this.src='../assets/images/placeholder.jpg'">
            </td>
            <td>
                <strong>${project.title}</strong>
                <br>
                <small style="color: #6b7280;">${project.description.substring(0, 50)}...</small>
            </td>
            <td>
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join(' ')}
            </td>
            <td>
                <span class="status-badge ${project.status}">${project.status}</span>
            </td>
            <td>
                <div class="action-buttons-table">
                    <button class="btn-icon edit" onclick="editProject(${project.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteProject(${project.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Load blog table
function loadBlogTable() {
    const blogPosts = getStoredData(STORAGE_KEYS.blog);
    const tableBody = document.getElementById('blogTableBody');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    blogPosts.forEach(post => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <img src="${post.image}" alt="${post.title}" onerror="this.src='../assets/images/placeholder.jpg'">
            </td>
            <td>
                <strong>${post.title}</strong>
                <br>
                <small style="color: #6b7280;">${post.excerpt.substring(0, 50)}...</small>
            </td>
            <td>
                <span class="category-badge">${post.category}</span>
            </td>
            <td>${formatDate(post.publishDate)}</td>
            <td>
                <span class="status-badge ${post.status}">${post.status}</span>
            </td>
            <td>
                <div class="action-buttons-table">
                    <button class="btn-icon edit" onclick="editBlogPost(${post.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteBlogPost(${post.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// CRUD Operations for Projects
function editProject(id) {
    const projects = getStoredData(STORAGE_KEYS.projects);
    const project = projects.find(p => p.id === id);
    
    if (!project) return;
    
    currentEditItem = project;
    currentEditType = 'project';
    
    // Populate form
    document.getElementById('projectId').value = project.id;
    document.getElementById('projectTitle').value = project.title;
    document.getElementById('projectDescription').value = project.description;
    document.getElementById('projectTechnologies').value = project.technologies.join(', ');
    document.getElementById('projectStatus').value = project.status;
    document.getElementById('projectLiveUrl').value = project.liveUrl || '';
    document.getElementById('projectGithubUrl').value = project.githubUrl || '';
    
    // Update modal title
    document.getElementById('projectModalTitle').textContent = 'Edit Project';
    
    // Show modal
    openModal('projectModal');
}

function deleteProject(id) {
    const projects = getStoredData(STORAGE_KEYS.projects);
    const project = projects.find(p => p.id === id);
    
    if (!project) return;
    
    showConfirmDialog(
        `Are you sure you want to delete "${project.title}"?`,
        () => {
            const updatedProjects = projects.filter(p => p.id !== id);
            localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(updatedProjects));
            loadProjectsTable();
            updateDashboardStats();
            showNotification('Project deleted successfully', 'success');
        }
    );
}

// CRUD Operations for Blog Posts
function editBlogPost(id) {
    const blogPosts = getStoredData(STORAGE_KEYS.blog);
    const post = blogPosts.find(p => p.id === id);
    
    if (!post) return;
    
    currentEditItem = post;
    currentEditType = 'blog';
    
    // Populate form
    document.getElementById('blogId').value = post.id;
    document.getElementById('blogTitle').value = post.title;
    document.getElementById('blogExcerpt').value = post.excerpt;
    document.getElementById('blogContent').value = post.content;
    document.getElementById('blogCategory').value = post.category;
    document.getElementById('blogTags').value = post.tags.join(', ');
    document.getElementById('blogReadTime').value = post.readTime;
    document.getElementById('blogStatus').value = post.status;
    document.getElementById('blogDate').value = post.publishDate;
    
    // Update modal title
    document.getElementById('blogModalTitle').textContent = 'Edit Blog Post';
    
    // Show modal
    openModal('blogModal');
}

function deleteBlogPost(id) {
    const blogPosts = getStoredData(STORAGE_KEYS.blog);
    const post = blogPosts.find(p => p.id === id);
    
    if (!post) return;
    
    showConfirmDialog(
        `Are you sure you want to delete "${post.title}"?`,
        () => {
            const updatedPosts = blogPosts.filter(p => p.id !== id);
            localStorage.setItem(STORAGE_KEYS.blog, JSON.stringify(updatedPosts));
            loadBlogTable();
            updateDashboardStats();
            showNotification('Blog post deleted successfully', 'success');
        }
    );
}

// Setup form handlers
function setupFormHandlers() {
    // Project form
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', handleProjectSubmit);
    }
    
    // Blog form
    const blogForm = document.getElementById('blogForm');
    if (blogForm) {
        blogForm.addEventListener('submit', handleBlogSubmit);
    }
}

// Handle project form submission
function handleProjectSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const projectData = {
        title: formData.get('projectTitle') || document.getElementById('projectTitle').value,
        description: formData.get('projectDescription') || document.getElementById('projectDescription').value,
        technologies: (formData.get('projectTechnologies') || document.getElementById('projectTechnologies').value).split(',').map(t => t.trim()),
        status: formData.get('projectStatus') || document.getElementById('projectStatus').value,
        liveUrl: formData.get('projectLiveUrl') || document.getElementById('projectLiveUrl').value,
        githubUrl: formData.get('projectGithubUrl') || document.getElementById('projectGithubUrl').value,
        image: '../assets/images/placeholder.jpg' // Default image
    };
    
    const projects = getStoredData(STORAGE_KEYS.projects);
    const projectId = document.getElementById('projectId').value;
    
    if (projectId) {
        // Update existing project
        const index = projects.findIndex(p => p.id == projectId);
        if (index !== -1) {
            projects[index] = { ...projects[index], ...projectData };
            showNotification('Project updated successfully', 'success');
        }
    } else {
        // Add new project
        const newProject = {
            id: Date.now(),
            ...projectData,
            createdAt: new Date().toISOString()
        };
        projects.push(newProject);
        showNotification('Project added successfully', 'success');
    }
    
    localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    loadProjectsTable();
    updateDashboardStats();
    closeModal('projectModal');
    resetProjectForm();
}

// Handle blog form submission
function handleBlogSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const blogData = {
        title: formData.get('blogTitle') || document.getElementById('blogTitle').value,
        excerpt: formData.get('blogExcerpt') || document.getElementById('blogExcerpt').value,
        content: formData.get('blogContent') || document.getElementById('blogContent').value,
        category: formData.get('blogCategory') || document.getElementById('blogCategory').value,
        tags: (formData.get('blogTags') || document.getElementById('blogTags').value).split(',').map(t => t.trim()),
        readTime: parseInt(formData.get('blogReadTime') || document.getElementById('blogReadTime').value),
        status: formData.get('blogStatus') || document.getElementById('blogStatus').value,
        publishDate: formData.get('blogDate') || document.getElementById('blogDate').value,
        image: '../assets/images/placeholder.jpg' // Default image
    };
    
    const blogPosts = getStoredData(STORAGE_KEYS.blog);
    const blogId = document.getElementById('blogId').value;
    
    if (blogId) {
        // Update existing post
        const index = blogPosts.findIndex(p => p.id == blogId);
        if (index !== -1) {
            blogPosts[index] = { ...blogPosts[index], ...blogData };
            showNotification('Blog post updated successfully', 'success');
        }
    } else {
        // Add new post
        const newPost = {
            id: Date.now(),
            ...blogData,
            createdAt: new Date().toISOString()
        };
        blogPosts.push(newPost);
        showNotification('Blog post added successfully', 'success');
    }
    
    localStorage.setItem(STORAGE_KEYS.blog, JSON.stringify(blogPosts));
    loadBlogTable();
    updateDashboardStats();
    closeModal('blogModal');
    resetBlogForm();
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Reset current edit item
    currentEditItem = null;
    currentEditType = null;
}

// Reset forms
function resetProjectForm() {
    document.getElementById('projectForm').reset();
    document.getElementById('projectId').value = '';
    document.getElementById('projectModalTitle').textContent = 'Add New Project';
}

function resetBlogForm() {
    document.getElementById('blogForm').reset();
    document.getElementById('blogId').value = '';
    document.getElementById('blogModalTitle').textContent = 'Add New Blog Post';
}

// Utility functions
function getStoredData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        console.error('Error parsing stored data:', error);
        return [];
    }
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function showConfirmDialog(message, onConfirm) {
    const confirmModal = document.getElementById('confirmModal');
    const confirmMessage = document.getElementById('confirmMessage');
    const confirmBtn = document.getElementById('confirmBtn');
    
    if (confirmModal && confirmMessage && confirmBtn) {
        confirmMessage.textContent = message;
        
        // Remove existing event listeners
        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        
        // Add new event listener
        newConfirmBtn.addEventListener('click', () => {
            onConfirm();
            closeModal('confirmModal');
        });
        
        openModal('confirmModal');
    }
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeToggle = document.querySelector('.theme-toggle i');
    
    if (document.body.classList.contains('dark-theme')) {
        themeToggle.className = 'fas fa-sun';
        localStorage.setItem('adminTheme', 'dark');
    } else {
        themeToggle.className = 'fas fa-moon';
        localStorage.setItem('adminTheme', 'light');
    }
}

// Sidebar toggle for mobile
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// File upload handlers
function setupFileUploads() {
    // Project image upload
    const projectImageInput = document.getElementById('projectImage');
    if (projectImageInput) {
        projectImageInput.addEventListener('change', handleImageUpload);
    }
    
    // Blog image upload
    const blogImageInput = document.getElementById('blogImage');
    if (blogImageInput) {
        blogImageInput.addEventListener('change', handleImageUpload);
    }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // For demo purposes, we'll just show a preview
            // In a real application, you'd upload to a server
            console.log('Image uploaded:', file.name);
            showNotification('Image uploaded successfully', 'success');
        };
        reader.readAsDataURL(file);
    }
}

// Media grid (placeholder)
function loadMediaGrid() {
    const mediaGrid = document.getElementById('mediaGrid');
    if (!mediaGrid) return;
    
    // Placeholder media items
    mediaGrid.innerHTML = `
        <div class="media-item">
            <img src="../assets/images/ecom.png" alt="E-commerce">
            <div class="media-info">
                <h4>ecom.png</h4>
                <p>250 KB</p>
            </div>
        </div>
        <div class="media-item">
            <img src="../assets/images/cicd.png" alt="CI/CD">
            <div class="media-info">
                <h4>cicd.png</h4>
                <p>180 KB</p>
            </div>
        </div>
        <div class="media-item">
            <img src="../assets/images/dataa.png" alt="Data Analytics">
            <div class="media-info">
                <h4>dataa.png</h4>
                <p>320 KB</p>
            </div>
        </div>
    `;
}

// Initialize theme on load
function initializeTheme() {
    const savedTheme = localStorage.getItem('adminTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        const themeToggle = document.querySelector('.theme-toggle i');
        if (themeToggle) {
            themeToggle.className = 'fas fa-sun';
        }
    }
}

// Initialize theme
initializeTheme();
