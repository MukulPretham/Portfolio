# Skill Icons Setup

This portfolio website expects skill icons to be placed in the `public/skills/` directory.

## Required Icons

Based on the skills defined in `src/utils/data.ts`, you need to add PNG images for the following skills:

### Frontend
- `javascript.png`
- `typescript.png`
- `react.png`
- `nextjs.png`
- `html.png`
- `css.png`
- `tailwind.png`

### Backend
- `nodejs.png`
- `express.png`
- `python.png`
- `java.png`

### Database
- `mongodb.png`
- `postgresql.png`
- `mysql.png`

### Tools
- `git.png`
- `docker.png`
- `aws.png`

## Where to Get Icons

You can download skill icons from:
1. **Devicons**: https://devicon.dev/
2. **Simple Icons**: https://simpleicons.org/
3. **Iconify**: https://iconify.design/
4. **GitHub**: Search for "skill icons" or "tech stack icons"

## Icon Specifications

- **Format**: PNG (preferred) or SVG
- **Size**: Recommended 128x128px or 256x256px
- **Background**: Transparent background preferred
- **Naming**: Use lowercase with hyphens (e.g., `node-js.png` or `nodejs.png`)

## Adding New Skills

1. Add the skill to the `skills` array in `src/utils/data.ts`
2. Add the corresponding icon file to `public/skills/`
3. Make sure the `icon` path in the skill object matches the filename

## Example

If you add a skill like:
```typescript
{ name: "Vue.js", icon: "/skills/vuejs.png", category: "frontend" }
```

Make sure you have a file at: `public/skills/vuejs.png`


