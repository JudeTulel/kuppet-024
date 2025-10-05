# KUPPET west pokot Website Clone

A modern React-based clone of the KUPPET west pokot Branch website, featuring smooth animations, responsive design, and professional styling.

## 🚀 Features

### Core Functionality
- **Responsive Design**: Mobile-first approach with seamless adaptation across all devices
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Modern UI**: Clean, professional design using Tailwind CSS
- **Image Placeholders**: Placeholder images for all visual content
- **Interactive Elements**: Hover effects, animated counters, and smooth transitions

### Sections Implemented
- **Header**: Navigation, contact info, social media links, member login
- **Hero Section**: Image carousel with 5 slides and call-to-action buttons
- **Welcome Section**: Mission statement and strategic plan overview
- **Infrastructure Projects**: Union bus and plaza construction details
- **Strategic Goals**: 8 comprehensive goals with BBF benefits package
- **Statistics**: Animated counters showing impact metrics
- **Testimonials**: Member feedback with ratings and profiles
- **Call to Action**: Leadership team and membership benefits
- **Footer**: Complete footer with links, newsletter signup, and disclaimer

## 🛠️ Technology Stack

- **Framework**: React 19.1.0 with Vite
- **Styling**: Tailwind CSS with custom KUPPET color scheme
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React icon library
- **UI Components**: shadcn/ui component library
- **Build Tool**: Vite for fast development and optimized builds

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Getting Started

1. **Extract the project files**
   ```bash
   unzip kuppet-westpokot-clone.zip
   cd kuppet-westpokot-clone
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
pnpm run build
# or
npm run build
```

The built files will be in the `dist/` directory.

## 🎨 Customization

### Colors
The project uses a custom KUPPET color scheme defined in `src/App.css`:
- Primary Green: `#4CAF50`
- Dark Green: `#2E7D32`
- Light Green: `#81C784`
- Accent Yellow: `#FFD700`
- Dark Yellow: `#FFA000`

### Images
Replace placeholder images in the components with actual images:
- Hero section backgrounds
- Infrastructure project images
- Team member photos
- Testimonial profile pictures

### Content
Update text content in each component file:
- `src/components/Header.jsx` - Navigation and contact info
- `src/components/HeroSection.jsx` - Hero slides content
- `src/components/StrategicGoals.jsx` - Goals and benefits
- `src/components/Statistics.jsx` - Metrics and numbers
- `src/components/Testimonials.jsx` - Member testimonials
- `src/components/CallToAction.jsx` - Team information
- `src/components/Footer.jsx` - Footer links and content

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ✨ Animation Features

- **Page Load**: Smooth entrance animations
- **Scroll Triggers**: Elements animate as they come into view
- **Hover Effects**: Interactive button and card animations
- **Counters**: Animated number counting for statistics
- **Carousel**: Smooth slide transitions with navigation
- **Floating Elements**: Subtle background animations

## 🔧 Development Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build
- `pnpm run lint` - Run ESLint

## 📁 Project Structure

```
kuppet-westpokot-clone/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── Header.jsx    # Navigation header
│   │   ├── HeroSection.jsx
│   │   ├── InfrastructureProjects.jsx
│   │   ├── StrategicGoals.jsx
│   │   ├── Statistics.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CallToAction.jsx
│   │   └── Footer.jsx
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.jsx           # Main application component
│   ├── App.css           # Global styles and custom CSS
│   ├── index.css         # Base styles
│   └── main.jsx          # Application entry point
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## 🎯 Performance

- **Bundle Size**: ~388KB (gzipped: ~120KB)
- **CSS Size**: ~102KB (gzipped: ~17KB)
- **Optimized Images**: Placeholder images for fast loading
- **Code Splitting**: Automatic code splitting with Vite
- **Tree Shaking**: Unused code elimination

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is created for educational and demonstration purposes. The original KUPPET west pokot website content and branding belong to their respective owners.

## 🤝 Contributing

This is a clone project for demonstration purposes. For the official KUPPET west pokot website, please contact the organization directly.

## 📞 Support

For technical issues with this clone, please refer to the documentation or create an issue in the project repository.

---

**Built with ❤️ for teachers by developers**
