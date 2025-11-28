# Nomathemba Januarie - UX/UI Designer Portfolio

A beautiful, modern, and interactive portfolio website showcasing UX/UI design work with a cute pink aesthetic.

## Features

- 🎀 Modern pink aesthetic with smooth animations
- 🌟 Floating star decorations and interactive elements
- 📱 Fully responsive design
- 🎨 Multiple pages: Hero, About Me, Projects, Project Stories, Contact
- ✨ Motion animations using Framer Motion
- 📧 Contact form with Sonner toast notifications
- 📄 Downloadable resume functionality

## Tech Stack

- **React 18** - UI Framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 4.0** - Styling
- **Motion (Framer Motion)** - Animations
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nomathemba-januarie-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will open at `http://localhost:3000`

## Building for Production

Build the project:
```bash
npm run build
```

The build files will be generated in the `dist` folder (you can change this in `vite.config.ts`).

Preview the production build locally:
```bash
npm run preview
```

## Deployment to Vercel

### Method 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Method 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Vite and configure the build settings
6. Click "Deploy"

## Build Configuration

The project is configured in `vite.config.ts`:
- **Output Directory**: `dist` (you can change this to `build` or any folder name)
- **Code Splitting**: Optimized chunks for React, Motion, and UI libraries
- **Source Maps**: Disabled for production

To change the output folder name:
1. Open `vite.config.ts`
2. Change `outDir: 'dist'` to your preferred folder name (e.g., `'build'`)

## Project Structure

```
/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.tsx
│   │   ├── HeroPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── ProjectStoryPage.tsx
│   │   └── ContactPage.tsx
│   ├── imports/             # SVG path data
│   │   └── svg-381wi8e4a0.ts
│   ├── styles/              # Global styles
│   │   └── globals.css
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## Custom Fonts

The project uses Google Fonts:
- **Rammetto One** - Hero headings
- **Rubik Doodle Shadow** - Decorative text
- **Purple Purse** - Brand text
- **Roboto** - Body text

Fonts are loaded via Google Fonts CDN in `index.html`.

## Color Scheme

Primary colors:
- **Pink Primary**: `#af1458`
- **Pink Secondary**: `rgba(178,80,131,0.77)`
- **White Background**: `#ffffff`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Nomathemba Januarie. All rights reserved.

## Contact

For any inquiries, please use the contact form on the website or reach out via:
- LinkedIn: [Your LinkedIn]
- Email: [Your Email]
