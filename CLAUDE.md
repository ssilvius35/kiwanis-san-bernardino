# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with the Kiwanis Club of San Bernardino website.

## Tech Stack

- **Framework**: Astro 4.x (Static Site Generator)
- **Styling**: Tailwind CSS 3.x
- **Deployment**: Netlify (free tier)
- **Content**: Markdown files in src/content/
- **Forms**: Netlify Forms (free tier includes 100 submissions/month)
- **Package Manager**: npm

## Development Commands

```bash
npm run dev          # Start dev server at localhost:4321
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run astro        # Run Astro CLI commands
```

## Project Structure

```
kiwanis-san-bernardino/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── EventCard.astro
│   │   ├── Navigation.astro
│   │   └── MeetingInfo.astro
│   ├── layouts/           # Page templates
│   │   └── BaseLayout.astro
│   ├── pages/             # Routes (file = URL)
│   │   ├── index.astro    # Home page
│   │   ├── about.astro
│   │   ├── events/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── news/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── membership.astro
│   │   ├── service-projects.astro
│   │   └── contact.astro
│   ├── content/           # Markdown content
│   │   ├── events/        # Event .md files
│   │   ├── news/          # News/blog posts
│   │   ├── projects/      # Service projects
│   │   └── config.ts      # Content collections config
│   └── styles/
│       └── global.css
├── public/                # Static assets (images, PDFs, favicon)
├── package.json
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── netlify.toml           # Deploy configuration
└── README.md
```

## Content Management

### Adding Events
1. Create new file in `src/content/events/` with format: `YYYY-MM-DD-event-name.md`
2. Include frontmatter with required fields:
   ```yaml
   ---
   title: "Event Name"
   date: 2024-03-15
   time: "6:00 PM"
   location: "Meeting Location"
   description: "Brief description"
   featured: false
   ---
   ```

### Adding News Posts
1. Create new file in `src/content/news/` with format: `YYYY-MM-DD-title.md`
2. Include frontmatter:
   ```yaml
   ---
   title: "News Title"
   date: 2024-03-15
   author: "Author Name"
   excerpt: "Brief summary"
   ---
   ```

### Adding Service Projects
1. Create new file in `src/content/projects/` with descriptive filename
2. Include project details and impact metrics

## Key Architecture Decisions

- **Static Generation**: Builds to static HTML for maximum performance and security
- **Component-Based**: Reusable Astro components for consistent UI
- **Content Collections**: Type-safe Markdown content with frontmatter validation
- **Mobile-First**: Tailwind CSS with responsive design principles
- **SEO Optimized**: Automatic sitemap, meta tags, and structured data
- **Accessibility**: WCAG 2.1 AA compliance built into components

## File Naming Conventions

- **Components**: PascalCase (EventCard.astro, Navigation.astro)
- **Pages**: kebab-case (about-us.astro, service-projects.astro)
- **Content**: Date-prefixed for events/news (2024-03-15-spring-fundraiser.md)
- **Images**: Descriptive lowercase (kiwanis-logo.png, meeting-photo-march.jpg)

## Styling Guidelines

- Use Tailwind CSS utility classes
- Custom styles in global.css only when necessary
- Follow mobile-first responsive design
- Maintain consistent spacing with Tailwind's spacing scale
- Use Kiwanis brand colors defined in tailwind.config.mjs

## Deployment

1. **Automatic**: Push to main branch triggers Netlify deployment
2. **Preview**: Pull requests get preview deployments
3. **Domain**: Configure custom domain in Netlify dashboard
4. **SSL**: Automatically provided by Netlify

## Common Maintenance Tasks

### Update Club Information
- Meeting time/location: Edit `src/components/MeetingInfo.astro`
- Contact details: Edit `src/pages/contact.astro`
- Board members: Update `src/content/board-members.json`

### Add New Pages
1. Create `.astro` file in `src/pages/`
2. Use BaseLayout for consistent structure
3. Add navigation link to `src/components/Navigation.astro`

### Update Images
- Replace files in `public/images/`
- Maintain same filenames to avoid breaking links
- Optimize images before upload (WebP preferred)

## SEO Configuration

- Site metadata in `astro.config.mjs`
- Page-specific meta tags in frontmatter
- Automatic Open Graph tags
- Structured data for events and organization info

## Performance Features

- Automatic image optimization
- CSS/JS minification in production
- Critical CSS inlined
- Static HTML generation (no JavaScript required for content)
- Lighthouse scores typically 95+

## Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- Keyboard navigation support
- High contrast color ratios
- Screen reader friendly

## Forms Configuration

Using Netlify Forms (100 free submissions/month):
- Contact form: `/contact`
- Membership inquiry: `/membership`
- Event RSVP: Individual event pages
- Newsletter signup: Site-wide component

## Troubleshooting

### Common Issues
- **Build fails**: Check for TypeScript errors in terminal
- **Content not showing**: Verify frontmatter format in Markdown files
- **Styles not loading**: Ensure Tailwind classes are used correctly
- **Images not displaying**: Check file paths and ensure images are in `public/`

### Development Tips
- Use `npm run dev` for hot reload during development
- Check browser console for JavaScript errors
- Validate Markdown frontmatter format
- Test mobile responsiveness with browser dev tools

## Contact for Technical Issues

This website is maintained by Kiwanis Club of San Bernardino technical team. For urgent issues:
1. Check this CLAUDE.md file first
2. Review recent commits in Git history
3. Test in incognito/private browser mode
4. Contact technical maintainer if issues persist