
# Suresh Palliyaguruge – Official Portfolio Website

A modern, responsive personal portfolio website for **Suresh Palliyaguruge**, a Sri Lankan model, actor, fashion designer, model trainer, choreographer and digital content creator.

The website showcases his professional journey, modelling portfolio, acting career, achievements, fashion projects, media appearances and contact information.

---

## About the Project

The website is designed with a premium editorial aesthetic, combining elegant typography, cinematic photography, smooth animations and a responsive user interface.

### Main Features

- Responsive navigation bar with mobile menu.
- Transparent navigation styling with scroll effects.
- Animated homepage hero section.
- Personal introduction and professional profile.
- Modelling and acting portfolio.
- Categorized photography gallery.
- Image filtering functionality.
- Full-screen image lightbox.
- Achievements and awards showcase.
- Crystal Awards 2026 recognition section.
- Fashion and commercial portfolio.
- LEAGO Smart Fashion showcase.
- Media and television appearances.
- Contact and enquiry section.
- Social media integration.
- Responsive footer and back-to-top button.
- Accessibility and reduced-motion support.

---

## Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- React Router DOM
- Framer Motion
- Lucide React
- CSS3

### Development Tools
- Node.js
- npm
- Git
- Visual Studio Code

---

## Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   └── images/
│   │       ├── hero/
│   │       ├── portfolio/
│   │       ├── achievements/
│   │       ├── pageants/
│   │       └── gallery/
│   │           ├── fashion/
│   │           ├── editorial/
│   │           ├── commercial/
│   │           ├── traditional/
│   │           ├── casual/
│   │           ├── portraits/
│   │           └── behind-the-scenes/
│   │
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── CallToAction.tsx
│   │   ├── Footer.tsx
│   │   ├── ImageLightbox.tsx
│   │   ├── Logo.tsx
│   │   ├── Navbar.tsx
│   │   ├── Placeholder.tsx
│   │   ├── Reveal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── SocialLinks.tsx
│   │
│   ├── data/
│   │   ├── achievements.ts
│   │   ├── gallery.ts
│   │   └── site.ts
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Acting.tsx
│   │   ├── Media.tsx
│   │   ├── Achievements.tsx
│   │   └── Contact.tsx
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Frontend Folder

```bash
cd frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The website will be available at:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

---

## Portfolio Categories

The portfolio includes the following photography categories:

| Category | Description |
|---|---|
| All | All portfolio photographs |
| Fashion | Fashion modelling projects |
| Editorial | Editorial photoshoots |
| Commercial | Commercial modelling and brand projects |
| Achievements | Awards and recognition |
| Casual & Streetwear | Casual fashion and LEAGO campaigns |
| Portraits | Professional portraits |
| Behind The Scenes | Behind-the-scenes photography |

### Adding New Portfolio Images

Images can be added through two methods.

#### Method 1: Register Images in gallery.ts

Import the image:

```typescript
import newImage from '../assets/images/portfolio/new-image.jpg';
```

Register it:

```typescript
newImage: directPhoto(
  newImage,
  'Description of the photograph'
),
```

Add it to the `builtIn` array:

```typescript
{
  photo: photos.newImage,
  title: 'New Portfolio Project',
  categories: ['Fashion', 'Portraits'],
},
```

#### Method 2: Automatic Gallery Folder

Add photographs to the appropriate folder:

```text
assets/images/gallery/
    fashion/
    editorial/
    commercial/
    traditional/
    casual/
    portraits/
    behind-the-scenes/
```

The gallery automatically loads supported image formats from these folders.

Supported formats:

- JPG
- JPEG
- PNG
- WEBP

---

## Achievements and Recognition

The achievements section showcases professional awards and milestones.

### Crystal Awards 2026

- Uprising Traditional Act of the Year – Award of Excellence.
- LEAGO Model Academy – Award of Excellence.

### Previous Achievements

**2023**
- Winner – Siyane Sirikatha Avurudu Kumara.
- Top 5 Finalist – Hiru Avurudu Kumara.

**2022**
- Winner – Siyane Avurudu Kumara Kumariya.
- Mr. Best Personality – Siyane Avurudu Kumara Kumariya.

**2021**
- Top 6 Finalist – Mr. & Miss Teen Sri Lanka.
- 1st Runner-up – Best National Costume.
- 2nd Runner-up – Best Talent.

**Additional Recognition**
- Winner, Most Popular – Walk With Glamour.

---

## LEAGO Smart Fashion

The website also showcases LEAGO Smart Fashion, a contemporary streetwear fashion brand owned and designed by Suresh Palliyaguruge.

LEAGO-related photographs are displayed under:

- Commercial
- Casual & Streetwear

---

## Design and User Experience

The website uses a premium visual design system.

### Colour Palette

| Colour | Hex Code |
|---|---|
| Black | `#080808` |
| Charcoal | `#151515` |
| White | `#FFFFFF` |
| Soft Background | `#F5F5F2` |
| Dusty Rose | `#B5A0A4` |
| Muted Dusty Rose | `#927D82` |
| Light Dusty Rose | `#E8D9DD` |
| Burgundy | `#520A1C` |

### Typography

- Bodoni Moda – Headings and editorial typography.
- Jost – Main body text.
- Noto Sans Sinhala – Sinhala text support.

### Animations

Framer Motion is used for:

- Hero section animations.
- Scroll-based image movement.
- Reveal animations.
- Page content transitions.
- Portfolio gallery transitions.
- Mobile navigation animations.

---

## Responsive Design

The website supports:

- Mobile devices.
- Tablets.
- Laptops.
- Desktop computers.
- Large desktop displays.

CSS media queries and flexible layouts are used to provide an optimized viewing experience across screen sizes.

---

## Accessibility

Accessibility features include:

- Semantic HTML elements.
- Image alternative text.
- Keyboard navigation.
- Visible focus indicators.
- Accessible navigation labels.
- Escape key support for mobile navigation and overlays.
- Reduced-motion preferences.
- Responsive touch-friendly controls.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build production files |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint, if configured |

---

## Author

**Suresh Palliyaguruge**

Sri Lankan Model | Actor | Fashion Designer | Model Trainer | Choreographer | Digital Content Creator

**Fashion Brand:** LEAGO Smart Fashion

---

## License

This project is developed as a personal portfolio website.

All personal photographs, branding materials, logos and other original content belong to their respective owners. Reproduction or redistribution requires appropriate permission.

---

© 2026 Suresh Palliyaguruge. All Rights Reserved.
```

**Save the file as:** `frontend/README.md`

Replace `<repository-url>` with your actual GitHub repository URL before publishing.
