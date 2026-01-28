# Portfolio

A modern, production-ready portfolio website built with React, Vite, and Three.js. Features an interactive 3D hero section with pointer and scroll reactivity, along with accessible fallbacks.

## Features

- 🚀 **Fast**: Built with Vite for lightning-fast development and optimized production builds
- 🎨 **Interactive Hero**: Three.js powered 3D particle system that responds to mouse movement and scrolling
- ♿ **Accessible**: Full support for `prefers-reduced-motion` with CSS/SVG fallbacks
- 📱 **Responsive**: Mobile-first design that works on all devices
- 🎯 **Components**: Hero, About, Projects (with detail modal), Contact form, and Footer
- 🎨 **Theme System**: CSS custom properties for easy theming
- ✅ **Tested**: Comprehensive test suite with Vitest and React Testing Library
- 🔄 **CI/CD**: GitHub Actions workflow for automated testing and deployment

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 7
- **3D Graphics**: Three.js
- **Testing**: Vitest + React Testing Library
- **Linting**: ESLint
- **Deployment**: GitHub Pages (via GitHub Actions)

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Building

Build for production:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

### Linting

Run ESLint:
```bash
npm run lint
```

## Deployment

### GitHub Pages

This portfolio is configured to deploy automatically to GitHub Pages via GitHub Actions.

1. Push to the `main` branch
2. The GitHub Actions workflow will automatically:
   - Run linting
   - Run tests
   - Build the project
   - Deploy to GitHub Pages

### Manual Deployment

You can also deploy manually to any static hosting service:

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service of choice:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3
   - etc.

## Project Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions workflow
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── Hero.jsx          # 3D hero section
│   │   ├── About.jsx         # About section
│   │   ├── Projects.jsx      # Projects with modal
│   │   ├── Contact.jsx       # Contact form
│   │   └── Footer.jsx        # Footer
│   ├── hooks/                # Custom React hooks
│   │   └── usePrefersReducedMotion.js
│   ├── styles/               # Global styles
│   │   └── theme.css         # CSS custom properties
│   ├── test/                 # Test files
│   │   ├── setup.js
│   │   ├── App.test.jsx
│   │   ├── Hero.test.jsx
│   │   ├── Projects.test.jsx
│   │   └── Contact.test.jsx
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── vitest.config.js         # Vitest configuration
└── README.md                # This file
```

## Customization

### Update Personal Information

1. Edit `src/components/Hero.jsx` - Update name and title
2. Edit `src/components/About.jsx` - Update bio and skills
3. Edit `src/components/Projects.jsx` - Add your projects
4. Edit `src/components/Contact.jsx` - Update contact information
5. Edit `src/components/Footer.jsx` - Update footer content

### Theme Customization

All theme tokens are defined in `src/styles/theme.css`. You can customize:
- Colors
- Typography
- Spacing
- Borders
- Shadows
- Transitions

### Three.js Scene Customization

The interactive hero background can be customized in `src/components/Hero.jsx`:
- Particle count
- Colors
- Animation speed
- Mouse sensitivity
- Scroll reactivity

## Accessibility

This portfolio follows web accessibility best practices:

- Semantic HTML
- ARIA labels where appropriate
- Keyboard navigation support
- Focus indicators
- `prefers-reduced-motion` support with fallbacks
- Color contrast compliance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lighthouse score: 95+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Code splitting for optimal loading

## License

MIT License - feel free to use this template for your own portfolio!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you have any questions or need help, please open an issue on GitHub.
