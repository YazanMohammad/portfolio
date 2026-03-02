<<<<<<< HEAD
# 🚀 Portfolio Website

A modern, full-featured portfolio website built with **Next.js**, **TypeScript**, and **Tailwind CSS**. Showcase your projects, blog, case studies, and connect with visitors through a beautiful admin dashboard.

---

## ✨ Features

- 📱 **Responsive Design** - Mobile-first approach with beautiful UI across all devices
- 🎨 **Modern UI Components** - Custom-built component library with smooth animations
- 🔐 **Admin Dashboard** - Manage projects, blog posts, case studies, and testimonials
- 📝 **Blog System** - Full-featured blogging platform with markdown support
- 📊 **GitHub Integration** - Display your GitHub repositories and statistics
- 🎓 **Experience & Education** - Timeline views for your professional background
- 💼 **Case Studies** - Showcase your best work with detailed case studies
- 🛠️ **Tech Stack Visualization** - Display your technical skills interactively
- 📧 **Newsletter** - Build your audience with integrated newsletter subscription
- 💬 **Testimonials** - Collect and display testimonials from clients/colleagues
- 🌙 **Dark Mode** - Built-in theme switching for comfortable viewing
- 🚀 **Performance Optimized** - Fast loading, SEO-friendly, and highly optimized
- 🔔 **Real-time Updates** - Admin changes reflect instantly on the site
- 📱 **Contact Form** - Integrated contact system with email notifications

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | Next.js 14+, React, TypeScript, Tailwind CSS |
| **Backend** | Node.js, Next.js API Routes |
| **Database** | Supabase (PostgreSQL), Prisma ORM |
| **Authentication** | NextAuth.js |
| **Styling** | Tailwind CSS, PostCSS |
| **Development** | ESLint, TypeScript |
| **Deployment** | Vercel |

---

## 📦 Getting Started

### Prerequisites

- **Node.js** 18+ and npm/yarn/pnpm installed
- **Git** for version control
- Supabase account for database
- NextAuth.js configuration

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL=your_supabase_connection_string

   # NextAuth
   NEXTAUTH_SECRET=your_secret_key
   NEXTAUTH_URL=http://localhost:3000

   # GitHub
   GITHUB_ID=your_github_app_id
   GITHUB_SECRET=your_github_app_secret
   
   # Other APIs
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

---

## 🎯 Project Structure

```
portfolio/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard pages
│   ├── blog/              # Blog pages
│   ├── projects/          # Projects showcase
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── admin/             # Admin-specific components
│   └── ui/                # UI component library
├── lib/                   # Utility functions and helpers
├── prisma/                # Database schema and migrations
├── public/                # Static assets
├── actions/               # Server actions
└── scripts/               # Database seed scripts
```

---

## 🚀 Available Scripts

### Development
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
```

### Database
```bash
npx prisma migrate dev   # Run migrations
npx prisma db seed       # Seed database with sample data
npx prisma studio       # Open Prisma Studio GUI
```

### Linting & Code Quality
```bash
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
```

---

## 📱 Key Features Explained

### Admin Dashboard
Manage all aspects of your portfolio from a centralized dashboard:
- Create and edit blog posts
- Add projects and case studies
- Manage your experience and education
- Handle contact messages
- Manage testimonials
- View site analytics

### Blog
Write and publish blog posts with:
- Markdown support
- Code syntax highlighting
- SEO optimization
- Comments section

### Projects & Case Studies
Showcase your work with:
- Project cards with filtering
- Detailed case study pages
- Tech stack display
- Links to live demos and source code

### GitHub Integration
- Automatically display your top repositories
- Show GitHub statistics and contributions

---

## 🔐 Authentication

This project uses **NextAuth.js** for authentication. Currently configured for:
- Admin access to the dashboard
- Secure API endpoints
- Session management

---

## 🎨 Customization

### Branding
- Update site metadata in [next.config.ts](next.config.ts)
- Customize colors in Tailwind config
- Replace logo and favicon in `public/`

### Content
- Edit home page content in [app/page.tsx](app/page.tsx)
- Add new admin features in [app/admin/](app/admin/)
- Modify API endpoints in [app/api/](app/api/)

---

## 📊 Database Schema

The project uses Prisma ORM with the following main models:
- **User** - Admin users
- **Project** - Portfolio projects
- **Blog** - Blog posts
- **Experience** - Work experience
- **Education** - Educational background
- **Skill** - Technical skills
- **Testimonial** - Client testimonials
- **Message** - Contact form submissions

See [prisma/schema.prisma](prisma/schema.prisma) for the complete schema.

---

## 🚀 Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables
4. Deploy with one click

[Deploy on Vercel](https://vercel.com/new)

### Other Deployment Options
- **Netlify** - Static site generation
- **Docker** - Containerized deployment
- **Self-hosted** - On your own server

---

## 📈 Performance

This portfolio is optimized for:
- ⚡ Fast page loads with Next.js optimization
- 🎯 SEO-friendly with proper meta tags
- 📊 Core Web Vitals
- 🖼️ Image optimization
- 🗜️ Code splitting

---

## 🐛 Troubleshooting

### Common Issues

**Port 3000 already in use**
```bash
# Use a different port
npm run dev -- -p 3001
```

**Database connection error**
- Check your DATABASE_URL in `.env.local`
- Ensure Supabase database is running

**Authentication not working**
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain

---

## 📝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🤝 Support

For support, please open an issue on GitHub or contact through the portfolio contact form.

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Guide](https://next-auth.js.org)
- [Supabase Documentation](https://supabase.com/docs)

---

## 👤 Author

**Yazan**

- GitHub: [@yazan](https://github.com/yazan)
- Portfolio: [Your Portfolio URL]

---

**Made with ❤️ by Yazan**
=======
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
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
