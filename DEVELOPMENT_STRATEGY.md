# Development Strategy & Best Practices
## Kiwanis Club of San Bernardino Website

*Last Updated: August 27, 2025*

---

## 📋 Current Project Status

### ✅ Completed
- Git repository initialized and connected to GitHub
- Basic Astro project structure created
- Tailwind CSS configured with Kiwanis brand colors
- BaseLayout with responsive navigation
- Three initial pages: Home, About, Contact
- Netlify deployment configuration
- Comprehensive CLAUDE.md documentation

### ⚠️ Pending Setup
- Fix npm permissions: `sudo chown -R $(whoami) ~/.npm`
- Run `npm install` to install dependencies
- Deploy to Netlify for temporary domain

### 🔗 Project Links
- **Repository**: https://github.com/ssilvius35/kiwanis-san-bernardino
- **Future Domain**: kiwanis-san-bernardino.netlify.app (not yet deployed)
- **Local Dev**: http://localhost:4321 (after npm install)

---

## 🎯 1. Iterative Development Framework

### Component-First Approach
Build the site one component at a time rather than entire pages:

**Week 1: Foundation Components**
- Navigation refinement
- Header/Footer finalization
- MeetingInfo component
- Brand consistency

**Week 2: Content Display**
- EventCard component
- NewsCard component
- ServiceProject showcase
- Photo galleries

**Week 3: Interactive Elements**
- Event registration forms
- Newsletter signup
- Member portal basics
- Social media integration

**Week 4: Polish & Launch**
- Performance optimization
- SEO implementation
- Accessibility audit
- Analytics setup

### Content-Driven Design Process

1. **Discovery Phase**
   - Research other successful Kiwanis sites
   - Document common patterns and features
   - Identify unique San Bernardino requirements

2. **Wireframe Phase**
   - Create simple mockups for each component
   - Get stakeholder approval before coding
   - Focus on mobile-first design

3. **Implementation Phase**
   - Build one component at a time
   - Test thoroughly before moving on
   - Document each component

4. **Testing Phase**
   - Review with club members
   - Test on multiple devices
   - Verify accessibility

5. **Refinement Phase**
   - Iterate based on feedback
   - Optimize performance
   - Polish interactions

---

## 🛠️ 2. Recommended Tools & Extensions

### Priority 1: Code Quality Tools
```bash
# Install linting and formatting tools
npm install -D \
  eslint \
  prettier \
  eslint-plugin-astro \
  eslint-plugin-jsx-a11y \
  @typescript-eslint/parser \
  prettier-plugin-astro \
  @eslint/js \
  globals \
  typescript-eslint
```

**Benefits:**
- Consistent code formatting across all sessions
- Catch errors before runtime
- Enforce accessibility standards
- Claude Code will automatically respect these rules

### Priority 2: Development Tools
```bash
# Install Astro integrations
npm install -D \
  @astrojs/sitemap \
  @astrojs/partytown \
  astro-compress \
  astro-seo
```

**Benefits:**
- Automatic sitemap generation for SEO
- Analytics without performance impact
- Automatic compression of assets
- Better meta tag management

### Priority 3: Testing Tools
```bash
# Install testing frameworks
npm install -D \
  playwright \
  @astrojs/check
```

**Benefits:**
- Visual regression testing
- End-to-end testing capability
- TypeScript validation for Astro files
- Automated testing that Claude can run

---

## 📁 3. Configuration Files to Add

### ESLint Configuration (eslint.config.js)
```javascript
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import typescript from 'typescript-eslint';

export default [
  js.configs.recommended,
  ...typescript.configs.recommended,
  ...astro.configs.recommended,
  {
    rules: {
      'no-unused-vars': 'error',
      'no-console': 'warn'
    }
  }
];
```

### Prettier Configuration (.prettierrc.json)
```json
{
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "bracketSpacing": true,
  "plugins": ["prettier-plugin-astro"],
  "overrides": [
    {
      "files": "*.astro",
      "options": {
        "parser": "astro"
      }
    }
  ]
}
```

### VS Code Settings (.vscode/settings.json)
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "astro-build.astro-vscode",
  "[astro]": {
    "editor.defaultFormatter": "astro-build.astro-vscode"
  },
  "eslint.validate": [
    "javascript",
    "typescript",
    "astro"
  ],
  "prettier.documentSelectors": ["**/*.astro"],
  "files.associations": {
    "*.astro": "astro"
  }
}
```

### Updated Scripts (add to package.json)
```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "lint": "eslint . && prettier --check .",
    "lint:fix": "eslint . --fix && prettier --write .",
    "check": "astro check && tsc --noEmit",
    "test": "playwright test",
    "test:ui": "playwright test --ui"
  }
}
```

---

## 🤖 4. Best Practices for Working with Claude Code

### Effective Prompting Strategy

**Good Prompt Example:**
```
"Create an EventCard component that:
- Displays event title, date, time, location
- Has hover effects with smooth transitions
- Is fully keyboard accessible
- Works responsively on mobile
- Follows our existing Tailwind patterns in BaseLayout.astro
- Includes proper TypeScript types"
```

### Iterative Refinement Process

1. **Initial Implementation**
   - Request basic functionality first
   - Ensure it works before adding complexity

2. **Accessibility Pass**
   - "Review this component for accessibility issues"
   - "Add ARIA labels and keyboard navigation"

3. **Performance Optimization**
   - "Optimize this component for performance"
   - "Add lazy loading for images"

4. **Documentation**
   - "Add JSDoc comments to this component"
   - "Create a usage example"

5. **Testing**
   - "Write tests for this component"
   - "Add edge case handling"

### Session Management Tips

- **Start each session with**: "Check CLAUDE.md and DEVELOPMENT_STRATEGY.md"
- **Use TodoWrite tool**: Track progress within sessions
- **Commit frequently**: After each component is complete
- **Test before moving on**: Run `npm run dev` to verify changes

---

## 📅 5. Content Development Phases

### Phase 1: Foundation (Current - Week 1)
- [x] Basic site structure
- [x] Navigation and layout
- [x] Contact form
- [ ] Add ESLint/Prettier
- [ ] Create component library page
- [ ] Set up local development

### Phase 2: Core Content (Week 2)
- [ ] Add real meeting information
- [ ] Create 2-3 example events
- [ ] Service project showcase
- [ ] Member testimonials section
- [ ] About page expansion

### Phase 3: Engagement Features (Week 3)
- [ ] Newsletter signup component
- [ ] Event registration system
- [ ] Photo gallery implementation
- [ ] Social media feed integration
- [ ] Membership application form

### Phase 4: Polish & Launch (Week 4)
- [ ] Performance audit and optimization
- [ ] SEO implementation (meta tags, sitemap)
- [ ] Full accessibility audit
- [ ] Google Analytics setup
- [ ] Deploy to production domain

---

## 📝 6. Content Needed from Club

### Immediate Needs
- [ ] Meeting location and time
- [ ] Contact email address
- [ ] Club leadership names and roles
- [ ] Brief club history

### Short-term Needs
- [ ] 5-10 high-quality photos
- [ ] List of upcoming events (next 3 months)
- [ ]Service project descriptions
- [ ] Member testimonials (2-3)

### Long-term Needs
- [ ] Newsletter content strategy
- [ ] Social media accounts to link
- [ ] Historical photos and documents
- [ ] Partner organization information

---

## 🚀 7. Next Session Checklist

### Before Starting Development
1. **Fix npm permissions**:
   ```bash
   sudo chown -R $(whoami) ~/.npm
   ```

2. **Install dependencies**:
   ```bash
   cd "/Users/stevekentmacbook/Dropbox (Personal)/Personal Dev Projects/Kiwanis Website"
   npm install
   ```

3. **Test local development**:
   ```bash
   npm run dev
   ```

4. **Set up Netlify deployment**:
   - Go to netlify.com
   - Connect GitHub repository
   - Deploy to temporary domain

### For Next Coding Session

**Start with this prompt:**
```
"I'm continuing work on the Kiwanis Club website. Please:
1. Read CLAUDE.md and DEVELOPMENT_STRATEGY.md
2. Check current project status with git status
3. Review existing components in src/
4. Continue with the next phase of development"
```

**Priority Tasks:**
1. Install and configure ESLint/Prettier
2. Create remaining page stubs (events, membership, service-projects)
3. Build EventCard component
4. Add real club information to contact page

---

## 📚 8. Resources & References

### Kiwanis Resources
- [Kiwanis International](https://www.kiwanis.org)
- [Williamsburg Kiwanis](https://williamsburgkiwanis.org) (reference site)
- [Kiwanis Brand Guidelines](https://www.kiwanis.org/brand)

### Technical Documentation
- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Netlify Forms](https://www.netlify.com/products/forms/)
- [Claude Code Best Practices](https://claude.ai/code)

### Accessibility Resources
- [WebAIM](https://webaim.org)
- [A11y Project](https://www.a11yproject.com)
- [WAVE Tool](https://wave.webaim.org)

---

## 💡 9. Design Decisions & Rationale

### Why Astro?
- Perfect for content-focused sites
- Excellent performance (ships zero JS by default)
- Great developer experience with Claude Code
- Low hosting costs (static output)

### Why Tailwind CSS?
- Rapid prototyping capability
- Consistent design system
- Mobile-first by default
- Works well with component architecture

### Why Netlify?
- Free hosting for static sites
- Automatic deployments from Git
- Built-in form handling
- Global CDN included

### Why Component-First Development?
- Easier to test and iterate
- Better for AI-assisted development
- More maintainable codebase
- Allows incremental progress

---

## 📌 10. Important Notes

### Known Issues
- npm permissions need fixing before first install
- No domain access yet (using temporary .netlify.app domain)

### Technical Debt
- Need to add proper TypeScript types for all components
- Missing comprehensive error handling
- Need loading states for forms
- Mobile menu not yet implemented

### Future Enhancements
- Member portal with authentication
- Event payment processing
- Automated newsletter system
- Multi-language support

---

*This document should be updated after each development session to track progress and decisions.*