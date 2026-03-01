# My Company — Professional Services Website

![My Company Preview](https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive professional services company website built with **Next.js 16** and **Cosmic CMS**. Showcases services, team members, case studies, and client testimonials with a beautiful, conversion-focused design.

## Features

- 🏠 **Dynamic Homepage** — Hero section, featured services, team highlights, case studies & testimonials
- 🛠️ **Services** — Browse all services with detailed individual pages
- 👥 **Team Members** — Team directory with photos, bios, and contact details
- 📊 **Case Studies** — Client success stories with challenge/solution/results structure
- 💬 **Testimonials** — Client reviews with star ratings
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- ⚡ **Server-Side Rendering** — Excellent SEO and performance
- 🎨 **Modern Design** — Clean, professional blue-to-indigo color palette

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=69a4956fed5c4d6c65341b3c&clone_repository=69a496beed5c4d6c65341b6b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials."

### Code Generation Prompt

> "Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [React 19](https://react.dev/) — UI library

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) runtime installed
- A [Cosmic](https://www.cosmicjs.com) account with the content models set up

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables:
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```
4. Run the development server:
   ```bash
   bun dev
   ```

## Cosmic SDK Examples

### Fetching Services
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Case Study with Related Service
```typescript
const { object: caseStudy } = await cosmic.objects
  .findOne({ type: 'case-studies', slug: 'my-case-study' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Access related service via caseStudy.metadata.related_service
```

## Cosmic CMS Integration

This application uses four Cosmic object types:

| Object Type | Slug | Key Metafields |
|---|---|---|
| Services | `services` | name, icon, summary, description, featured_image |
| Team Members | `team-members` | full_name, job_title, bio, photo, email |
| Case Studies | `case-studies` | client_name, challenge, solution, results, related_service, featured_image |
| Testimonials | `testimonials` | client_name, company, quote, rating |

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy

### Netlify
1. Push your code to GitHub
2. Import the repository in [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in the Netlify dashboard
5. Deploy

<!-- README_END -->