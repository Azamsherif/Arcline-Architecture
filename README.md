# Architecture Portfolio Website

## Image Assets Required

This website requires the following images to be placed in the `images/` folder:

### About Section
- **about.jpg** (1200x800px) - Team photo or office interior

### Projects Section
- **project1.jpg** (800x600px) - Modern Villa (Residential)
- **project2.jpg** (800x600px) - Corporate Office (Commercial)
- **project3.jpg** (800x600px) - Luxury Apartment (Interior)
- **project4.jpg** (800x600px) - Contemporary House (Residential)
- **project5.jpg** (800x600px) - Shopping Complex (Commercial)
- **project6.jpg** (800x600px) - Restaurant Interior (Interior)

## How to Add Images

### Option 1: Use Your Own Images
1. Create an `images` folder in the project root
2. Add your architectural project photos with the names listed above
3. Recommended resolution: 800x600px or higher
4. Supported formats: JPG, PNG

### Option 2: Use Placeholder Images from Unsplash
Replace the image sources in `index.html` with Unsplash URLs:

```html
<!-- Example for about.jpg -->
<img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200" alt="About Us">

<!-- Example for project1.jpg -->
<img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800" alt="Modern Villa">
```

### Suggested Unsplash Search Terms:
- Modern architecture
- Contemporary building
- Interior design
- Office building
- Villa exterior
- Restaurant interior
- Commercial building

## Features

### Completed Features:
✅ Responsive navigation with sticky header
✅ Full-screen hero section with gradient overlay
✅ About section with animated counters
✅ Services section with 4 service cards
✅ Projects section with category filtering
✅ Modal popups for project details
✅ Contact form with validation
✅ Google Maps integration
✅ Social media links
✅ Smooth scroll animations
✅ AOS (Animate On Scroll) library integration
✅ Mobile-responsive design
✅ Modern color scheme (gold & navy blue)

### Technologies Used:
- HTML5
- CSS3 with CSS Variables
- Bootstrap 5.3
- JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Poppins & Lato)
- AOS Animation Library

## How to Run

1. Simply open `index.html` in a web browser
2. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

3. Access at: `http://localhost:8000`

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #c9a961;  /* Gold */
    --secondary-color: #1e3a5f; /* Navy Blue */
    --dark-color: #2c3e50;
    --light-color: #f8f9fa;
}
```

### Content
- Edit text content directly in `index.html`
- Update project details in the modal sections
- Modify contact information in the footer

### Fonts
Change fonts in the `<head>` section and CSS:
```css
body {
    font-family: 'Lato', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
    font-family: 'Poppins', sans-serif;
}
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License
Free to use for personal and commercial projects.

## Credits
- Bootstrap Framework
- Font Awesome Icons
- AOS Animation Library
- Google Fonts

---

**Developed with ❤️ for Modern Architecture**
"# Arcline-Architecture" 
"# Arcline-Architecture" 
