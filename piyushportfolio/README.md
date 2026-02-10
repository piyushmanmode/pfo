# 🎯 Professional CS Portfolio

A modern, responsive portfolio website for Computer Science students and professionals. Built with vanilla HTML, CSS, and JavaScript with a focus on performance and user experience.

## ✨ Features

- **Responsive Design** - Works perfectly on all devices
- **Dark/Light Mode** - Toggle between themes
- **Smooth Animations** - Intersection Observer API for scroll animations
- **Modern UI** - Clean, professional design
- **Interactive Elements** - Hover effects, smooth scrolling
- **Contact Form** - Functional contact form with validation
- **SEO Optimized** - Semantic HTML structure

## 🏗️ Structure

```
portfolio/
├── index.html              # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   └── script.js      # Interactive functionality
│   ├── images/            # Project screenshots and profile photo
│   └── resume.pdf         # Downloadable resume
└── README.md              # This file
```

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Replace placeholder content** with your information:
   - Update personal details in `index.html`
   - Add your profile photo to `assets/images/profile.jpg`
   - Add project screenshots to `assets/images/`
   - Replace `assets/resume.pdf` with your actual resume
3. **Customize** colors and styling in `assets/css/style.css`
4. **Deploy** to your preferred hosting platform

## 📝 Customization Guide

### Personal Information
Edit the following sections in `index.html`:

- **Hero Section**: Name, title, bio, and social links
- **About Section**: Personal description and statistics
- **Skills Section**: Your technical skills organized by category
- **Projects Section**: Your featured projects with descriptions
- **Achievements Section**: Certifications and accomplishments
- **Contact Section**: Contact information and form

### Styling
Modify CSS variables in `style.css` to change:

```css
:root {
    --primary-color: #3b82f6;    /* Main brand color */
    --secondary-color: #1e40af;  /* Secondary brand color */
    --accent-color: #f59e0b;     /* Accent color */
    /* ... other variables */
}
```

### Adding Projects
For each project, add a new `.project-card` in the projects section:

```html
<div class="project-card">
    <div class="project-image">
        <img src="assets/images/your-project.jpg" alt="Project Name">
        <div class="project-overlay">
            <a href="https://your-live-demo.com" class="project-link">
                <i class="fas fa-external-link-alt"></i>
            </a>
            <a href="https://github.com/your-repo" class="project-github">
                <i class="fab fa-github"></i>
            </a>
        </div>
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Brief description of your project and its impact.</p>
        <div class="project-tech">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
        </div>
    </div>
</div>
```

## 🌐 Deployment Options

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop your project folder to [Netlify](https://netlify.com)
2. Your site will be live instantly with a custom domain

### Vercel
1. Connect your GitHub repository to [Vercel](https://vercel.com)
2. Automatic deployments on every push

### Traditional Web Hosting
1. Upload files via FTP to your web hosting provider
2. Ensure `index.html` is in the root directory

## 🎨 Color Schemes

The portfolio includes predefined color schemes. You can easily switch between them by updating the CSS variables:

### Blue Theme (Default)
```css
--primary-color: #3b82f6;
--secondary-color: #1e40af;
```

### Green Theme
```css
--primary-color: #10b981;
--secondary-color: #047857;
```

### Purple Theme
```css
--primary-color: #8b5cf6;
--secondary-color: #7c3aed;
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Performance Tips

1. **Optimize Images**: Compress images before uploading
2. **Minimize CSS/JS**: Use minification tools for production
3. **Use CDN**: Consider using a CDN for faster loading
4. **Enable Caching**: Configure proper cache headers

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📞 Support

If you need help customizing your portfolio, feel free to reach out!

---

**Made with ❤️ for aspiring developers**
