# Community Engagement Platform - Frontend Website

A modern, responsive frontend website designed to showcase community engagement campaigns, fundraising initiatives, and organizational information. Built with cutting-edge web technologies to provide an intuitive and beautiful user experience.

## 🎯 Overview

This is a community-focused frontend website that showcases:

- Active fundraising campaigns with progress tracking
- Organizational focus areas and impact statistics
- Success stories through testimonials and timelines
- Call-to-action sections for user engagement
- Trust indicators and organizational credibility
- Beautiful, responsive design for all devices

## ✨ Features

- **Campaign Management** - Display ongoing campaigns with progress indicators and donation goals
- **Focus Areas** - Showcase organizational focus and mission areas
- **Statistics Dashboard** - Display key metrics and impact numbers
- **Testimonials** - Share success stories and community feedback
- **Timeline** - Illustrate organizational milestones and achievements
- **Trust Section** - Build credibility with trust indicators and certifications
- **Responsive Design** - Fully responsive layout that works on all devices
- **Modern UI** - Beautiful, modern interface with smooth animations
- **Optimized Performance** - Fast loading and SEO-friendly

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) - React framework for production
- **UI Library**: React 19 with JSX/TSX
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- **Component Library**: shadcn/ui + Base UI React
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - Production-ready animation library
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful, consistent icons
- **Type Safety**: TypeScript 5
- **Linting**: ESLint 9 with Next.js config

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── layout/              # Layout components
│   │   ├── Navbar.tsx       # Navigation bar
│   │   └── Footer.tsx       # Footer
│   ├── sections/            # Page section components
│   │   ├── Hero.tsx
│   │   ├── FeaturedCampaigns.tsx
│   │   ├── FocusAreas.tsx
│   │   ├── Stats.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Timeline.tsx
│   │   ├── GetInvolved.tsx
│   │   └── TrustSection.tsx
│   ├── shared/              # Reusable shared components
│   │   ├── Container.tsx
│   │   ├── InfoCard.tsx
│   │   ├── SectionHeader.tsx
│   │   └── ImagePlaceholder.tsx
│   └── ui/                  # UI components
│       ├── button.tsx
│       └── badge.tsx
├── data/                    # Static data and constants
│   ├── campaigns.ts
│   ├── focusAreas.ts
│   ├── stats.ts
│   ├── testimonials.ts
│   ├── timeline.ts
│   ├── getInvolved.ts
│   ├── trust.ts
│   └── navLinks.ts
├── lib/
│   └── utils.ts             # Utility functions
├── types/                   # TypeScript type definitions
└── hooks/                   # Custom React hooks

public/
├── images/                  # Static images
│   ├── campaigns/
│   ├── certificates/
│   ├── gallery/
│   ├── hero/
│   ├── icons/
│   └── logo/
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd intern-task
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

The page will auto-reload as you make changes to files.

## 📝 Available Scripts

| Script          | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start development server with hot reload |
| `npm run build` | Create an optimized production build     |
| `npm start`     | Start the production server              |
| `npm run lint`  | Run ESLint to check code quality         |

## 🔧 Configuration Files

- `next.config.ts` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint configuration
- `postcss.config.mjs` - PostCSS configuration
- `components.json` - shadcn/ui configuration

## 📊 Data Management

Static data is organized in the `src/data/` directory:

- **campaigns.ts** - Active fundraising campaigns
- **focusAreas.ts** - Organizational focus areas
- **stats.ts** - Impact statistics
- **testimonials.ts** - User testimonials
- **timeline.ts** - Organizational milestones
- **getInvolved.ts** - Call-to-action items
- **trust.ts** - Trust indicators and certifications
- **navLinks.ts** - Navigation links

These can be easily replaced with API calls as the project scales.

## 🎨 Styling

This project uses Tailwind CSS for styling with custom components built on top of Base UI and shadcn/ui. All styles are defined using utility classes and CSS modules where needed.

### Custom Components

Custom UI components are located in `src/components/ui/` and can be easily extended.

## 📱 Responsive Design

The application is fully responsive and tested on:

- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)
- Large screens (1280px and up)

## 🚀 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com/):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import the project to Vercel
3. Vercel will automatically detect Next.js and configure build settings
4. Click deploy

### Other Platforms

Build the application for production:

```bash
npm run build
npm start
```

The `out` directory contains the optimized production build.

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a new branch for your feature (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

### Code Style

- Follow the existing code style
- Use TypeScript for type safety
- Use ESLint rules defined in `eslint.config.mjs`
- Format code with Prettier (if configured)

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Framer Motion Documentation](https://www.framer.com/motion/animation/)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

Community Engagement Platform - Frontend Website

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for the deployment platform
- Tailwind CSS for the utility-first styling
- shadcn/ui and Base UI for the beautiful component libraries
- Framer Motion for smooth animations
- All contributors and supporters
