// Blog-specific JavaScript functionality

// Newsletter form handling
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        
        if (!email) {
            showNotification('Please enter your email address.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate newsletter subscription
        showNotification('Successfully subscribed to newsletter!', 'success');
        this.reset();
    });
}

// Blog post animations on scroll
function initBlogAnimations() {
    const blogPosts = document.querySelectorAll('.blog-post');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    blogPosts.forEach(post => {
        observer.observe(post);
    });
}

// Initialize blog animations
initBlogAnimations();

// Reading time calculator
function calculateReadingTime(text) {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const readingTime = Math.ceil(words / wordsPerMinute);
    return readingTime;
}

// Update reading times for blog posts
function updateReadingTimes() {
    const blogPosts = document.querySelectorAll('.blog-post');
    
    blogPosts.forEach(post => {
        const content = post.querySelector('.post-content p').textContent;
        const readingTime = calculateReadingTime(content);
        const readTimeElement = post.querySelector('.post-read-time');
        
        if (readTimeElement) {
            readTimeElement.innerHTML = `<i class="fas fa-clock"></i> ${readingTime} min read`;
        }
    });
}

// Search functionality (for future enhancement)
function initBlogSearch() {
    const searchInput = document.querySelector('.blog-search');
    const blogPosts = document.querySelectorAll('.blog-post');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            blogPosts.forEach(post => {
                const title = post.querySelector('h2, h3').textContent.toLowerCase();
                const content = post.querySelector('p').textContent.toLowerCase();
                const tags = Array.from(post.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
                
                const isMatch = title.includes(searchTerm) || 
                               content.includes(searchTerm) || 
                               tags.some(tag => tag.includes(searchTerm));
                
                if (isMatch || searchTerm === '') {
                    post.style.display = 'block';
                    post.style.opacity = '1';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    }
}

// Category filter functionality
function initCategoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogPosts = document.querySelectorAll('.blog-post');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.textContent.toLowerCase();
            
            blogPosts.forEach(post => {
                const postCategory = post.querySelector('.post-category');
                
                if (category === 'all' || !postCategory) {
                    post.style.display = 'block';
                } else {
                    const postCategoryText = postCategory.textContent.toLowerCase();
                    if (postCategoryText === category) {
                        post.style.display = 'block';
                    } else {
                        post.style.display = 'none';
                    }
                }
            });
        });
    });
}

// Pagination functionality
function initPagination() {
    const pageButtons = document.querySelectorAll('.page-btn');
    
    pageButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all buttons
            pageButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button (if it's a number)
            if (!isNaN(this.textContent)) {
                this.classList.add('active');
            }
            
            // Scroll to top of blog posts
            document.querySelector('.blog-posts').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// Social sharing functionality
function initSocialSharing() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.dataset.platform;
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            
            let shareUrl = '';
            
            switch(platform) {
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                    break;
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}

// Copy link functionality
function initCopyLink() {
    const copyButtons = document.querySelectorAll('.copy-link');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            navigator.clipboard.writeText(window.location.href).then(() => {
                showNotification('Link copied to clipboard!', 'success');
            }).catch(() => {
                showNotification('Failed to copy link.', 'error');
            });
        });
    });
}

// Blog post hover effects
function initBlogHoverEffects() {
    const blogPosts = document.querySelectorAll('.blog-post:not(.featured)');
    
    blogPosts.forEach(post => {
        post.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        post.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize all blog functionality
document.addEventListener('DOMContentLoaded', function() {
    updateReadingTimes();
    initBlogSearch();
    initCategoryFilter();
    initPagination();
    initSocialSharing();
    initCopyLink();
    initBlogHoverEffects();
});

// Lazy loading for blog images
function initLazyLoading() {
    const images = document.querySelectorAll('.post-image img');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
initLazyLoading();

// Blog post reading progress (for individual post pages)
function initReadingProgress() {
    const progressBar = document.querySelector('.reading-progress');
    
    if (progressBar) {
        window.addEventListener('scroll', function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            
            progressBar.style.width = scrolled + '%';
        });
    }
}

// Initialize reading progress
initReadingProgress();

// Table of contents generator (for individual post pages)
function generateTableOfContents() {
    const headings = document.querySelectorAll('.post-content h2, .post-content h3');
    const tocContainer = document.querySelector('.table-of-contents');
    
    if (headings.length > 0 && tocContainer) {
        const tocList = document.createElement('ul');
        
        headings.forEach((heading, index) => {
            const id = `heading-${index}`;
            heading.id = id;
            
            const listItem = document.createElement('li');
            const link = document.createElement('a');
            link.href = `#${id}`;
            link.textContent = heading.textContent;
            link.className = heading.tagName.toLowerCase();
            
            listItem.appendChild(link);
            tocList.appendChild(listItem);
        });
        
        tocContainer.appendChild(tocList);
    }
}

// Initialize table of contents
generateTableOfContents();
