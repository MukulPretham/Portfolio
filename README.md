# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and responsive design
- 📱 Mobile-friendly navigation
- 🎯 Organized data structure in `src/utils/data.ts`
- 🖼️ Skill icons with category filtering
- 📄 All content easily editable in one place
- 🌙 Dark mode support
- ⚡ Fast and optimized with Next.js

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main page
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   └── Navigation.tsx
└── utils/
    └── data.ts         # All portfolio data (EDIT THIS!)

public/
├── skills/            # Skill icon images (PNG format)
└── resume.pdf        # Your resume PDF
```

## Customization

### Updating Your Information

All your portfolio data is stored in `src/utils/data.ts`. Simply edit this file to update:

- Personal information (name, title, bio, contact)
- Skills (add/remove skills and their icons)
- Projects (add your projects with links)
- Work experience
- Education
- Certifications

### Adding Skill Icons

1. Download skill icons (PNG format, 128x128px recommended)
2. Place them in `public/skills/` directory
3. Update the `icon` path in `src/utils/data.ts` to match the filename

See `SKILLS_ICONS_README.md` for detailed instructions.

### Adding Projects

Edit the `projects` array in `src/utils/data.ts`:

```typescript
{
  id: "unique-id",
  title: "Project Name",
  description: "Short description",
  longDescription: "Detailed description",
  technologies: ["React", "Node.js"],
  githubUrl: "https://github.com/...",
  liveUrl: "https://your-project.com", // Optional
  imageUrl: "/project-image.png", // Optional
  featured: true,
}
```

### Adding Experience

Edit the `experiences` array in `src/utils/data.ts`:

```typescript
{
  id: "unique-id",
  company: "Company Name",
  position: "Your Position",
  location: "City, Country",
  startDate: "2023-01",
  endDate: "Present", // or "2024-12"
  description: [
    "Achievement or responsibility 1",
    "Achievement or responsibility 2",
  ],
  technologies: ["React", "TypeScript"],
}
```

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React** - UI library

## License

This project is open source and available for personal use.

## Support

For questions or issues, please open an issue on GitHub.
