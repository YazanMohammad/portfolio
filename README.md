# Portfolio

A modern, content-driven portfolio built with Next.js (App Router), TypeScript, Prisma, and Tailwind CSS. It includes a public site, admin dashboard, and API routes for managing projects, blog posts, testimonials, skills, and more.

## Highlights

- Public-facing pages for hero, projects, blog, testimonials, and contact
- Admin dashboard for managing content (projects, blog, testimonials, skills, stats)
- API routes for CRUD operations and content delivery
- Auth ready with NextAuth and server actions
- Prisma-backed data layer with seeds and migrations
- Email and newsletter integrations

## Tech Stack

- Framework: Next.js 16, React 19, TypeScript
- Styling: Tailwind CSS 4, Radix UI, clsx, class-variance-authority
- Data: Prisma, Supabase client
- Auth: NextAuth
- Forms and validation: React Hook Form, Zod
- Motion and UI: Framer Motion, Lucide, Sonner

## Project Structure

```
app/                 Next.js App Router pages, layouts, and routes
components/          UI and feature components
components/admin/    Admin dashboard widgets
lib/                 Data, auth helpers, and utility modules
actions/             Server actions (contact, resume)
prisma/              Prisma schema, seeds, migrations
public/              Static assets
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create a `.env` file and add the credentials required for your setup. You can derive what you need from:

- [auth.config.ts](auth.config.ts) for auth providers and callbacks
- [prisma/schema.prisma](prisma/schema.prisma) for database provider and connection
- [lib/supabase.ts](lib/supabase.ts) for Supabase configuration
- [actions/contact.ts](actions/contact.ts) for email provider settings

### 3) Set up the database (optional but recommended)

```bash
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

### 4) Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 to view the site.

## Scripts

```bash
npm run dev     # Start dev server
npm run build   # Prisma generate + production build
npm run start   # Start production server
npm run lint    # Lint the project
```

## Content Management

The admin interface is under [app/admin](app/admin). It includes pages for:

- Projects, blog posts, testimonials, skills, stats, education, and experience
- Repository stats and availability controls

## Deployment Notes

- Ensure all required environment variables are set
- Run `npm run build` before deploying
- Use a persistent database and run Prisma migrations in your deploy pipeline

## License

Private project. All rights reserved.
