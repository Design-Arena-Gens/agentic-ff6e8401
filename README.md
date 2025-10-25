# TuneEng Landing Page

A responsive, AI-powered English fluency platform landing page built with Next.js, React, and Tailwind CSS.

## Overview

TuneEng is a landing page designed to collect pre-registrations for an AI-powered English learning platform. The page features smooth animations, modern design, and comprehensive information about the platform's features.

## Features

- **Responsive Design**: Fully responsive across all device sizes
- **Modern UI**: Clean design with gradient backgrounds and glassmorphism effects
- **Animations**: Smooth entrance animations using Framer Motion
- **Pre-registration Form**: Functional email collection with validation
- **Component-based Architecture**: Modular, reusable React components

## Page Sections

1. **Hero Section**
   - Main headline: "Master English Communication with AI Precision"
   - Primary and secondary CTA buttons
   - Animated 3D floating sphere
   - Wave pattern background

2. **Features Section**
   - Four feature cards: Listen & Learn, Speak Confidently, Write Better, Read Smartly
   - Icon-based design with gradient backgrounds
   - Staggered animation entrance

3. **About Section** ("Built for the Bold")
   - Mission statement and value proposition
   - Laptop illustration with animated waveform
   - Platform statistics

4. **Early Access Section**
   - Three benefit cards highlighting early access perks
   - User testimonial with rating badges
   - Social proof indicators

5. **Final CTA Section**
   - Prominent email pre-registration form
   - Form validation and success feedback
   - Trust indicators (secure, no spam, instant access)

6. **Footer**
   - Company information and links
   - Social media icons
   - Copyright information

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript

## Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Main landing page
│   └── globals.css       # Global styles and custom CSS
├── components/
│   ├── Hero.tsx          # Hero section with CTA
│   ├── Features.tsx      # Features showcase
│   ├── About.tsx         # About/Mission section
│   ├── EarlyAccess.tsx   # Early access benefits
│   ├── FinalCTA.tsx      # Pre-registration form
│   └── Footer.tsx        # Footer with links
├── tailwind.config.ts    # Tailwind configuration
└── package.json          # Dependencies
```

## Customization

### Colors
The color palette can be customized in `tailwind.config.ts`:
- Primary colors: Blue shades
- Accent colors: Purple and pink gradients
- Custom gradients defined in the config

### Content
All text content is directly in the component files for easy editing:
- Headlines in `Hero.tsx`
- Feature descriptions in `Features.tsx`
- Mission statement in `About.tsx`
- Benefits in `EarlyAccess.tsx`

### Form Handling
The pre-registration form in `FinalCTA.tsx` currently logs to console. To connect to a backend:

```typescript
// Replace the console.log in handlePreRegister with:
await fetch('/api/pre-register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email }),
});
```

## Design Features

- **Wave Patterns**: SVG-based animated wave backgrounds
- **Gradient Text**: Multi-color gradient text effects
- **Glassmorphism**: Frosted glass effect on cards
- **Card Hover Effects**: Smooth lift and shadow transitions
- **Smooth Scrolling**: Native smooth scroll behavior
- **Custom Animations**: Float, pulse, and fade effects

## Performance

- Optimized with Next.js App Router
- Lazy loading of animations
- Minimal bundle size with tree-shaking
- Google Fonts preconnect for faster loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

This project is optimized for deployment on Vercel:

```bash
# Deploy to Vercel
vercel deploy --prod
```

## License

This project is proprietary software for TuneEng.

## Contact

For questions or support, contact the TuneEng team.
