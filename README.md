# Professional Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. This portfolio showcases professional projects, skills, and provides a seamless user experience with smooth animations and beautiful design.

## 🚀 Features

- **Modern Design**: Clean, professional design with gradient accents and smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Fast Performance**: Built with Vite for lightning-fast development and build times
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Beautiful project cards with technology tags
- **Skills Visualization**: Interactive skills section with progress bars
- **Dark Footer**: Professional footer with social links and newsletter signup

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library
- **Inter Font** - Modern, readable typography

## 📁 Project Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── App.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Components Overview

### Navbar
- Fixed navigation with smooth scrolling
- Mobile-responsive hamburger menu
- Active page highlighting
- Transparent to solid background on scroll

### Home
- Hero section with animated elements
- Call-to-action buttons
- Professional introduction
- Animated background elements

### About
- Personal information sidebar
- Professional experience timeline
- Education section
- Contact information

### Projects
- Featured projects showcase
- Project cards with images and descriptions
- Technology tags
- Live and GitHub links

### Skills
- Categorized skills with progress bars
- Interactive animations
- Experience statistics
- Learning section

### Contact
- Functional contact form
- Contact information cards
- Social media links
- Availability status

### Footer
- Newsletter signup
- Social media links
- Navigation links
- Back to top button

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the portfolio

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎯 Customization

### Personal Information
Update the following files with your information:

- **Home.jsx**: Update name, title, and description
- **About.jsx**: Update personal info, experience, and education
- **Projects.jsx**: Add your own projects with images and descriptions
- **Skills.jsx**: Modify skills and proficiency levels
- **Contact.jsx**: Update contact information and social links

### Styling
- **Colors**: Modify the gradient colors in `tailwind.config.js`
- **Fonts**: Change fonts in the CSS files
- **Animations**: Adjust animation timings in component files

### Images
- Replace placeholder images with your own
- Update project screenshots
- Add your profile picture

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Design Features

- **Gradient Accents**: Blue to purple gradients throughout
- **Smooth Transitions**: Hover effects and page transitions
- **Modern Typography**: Inter font family
- **Card-based Layout**: Clean, organized content presentation
- **Interactive Elements**: Buttons, forms, and navigation

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Functional components with hooks
- Consistent naming conventions
- Proper prop types (consider adding PropTypes)
- Clean, readable code structure

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure custom domain if needed

### GitHub Pages
1. Add `homepage` field to `package.json`
2. Install `gh-pages`: `npm install -D gh-pages`
3. Add deploy script and run: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, please open an issue on GitHub.

---

**Made with ❤️ using React, Vite, and Tailwind CSS**
