import { getRepositories, type Repository } from "@/lib/github";
import { prisma } from "@/lib/db";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Testimonials } from "@/components/Testimonials";
import { Blog } from "@/components/Blog";
import { CaseStudies } from "@/components/CaseStudies";
import { Timeline } from "@/components/Timeline";
import { Newsletter } from "@/components/Newsletter";
import { GitHubStats } from "@/components/GitHubStats";
import { TechStackViz } from "@/components/TechStackViz";

export const revalidate = 0; // Disable cache for instant updates

export default async function Home() {
  const username = process.env.GITHUB_USERNAME || "yazanmohammad";

  // Fetch all data in parallel for optimal performance
  const [
    repos,
    customProjects,
    repoConfigs,
    skills,
    experience,
    education,
    testimonials,
    blogPosts,
    caseStudies,
    stats,
  ] = await Promise.all([
    getRepositories(username),
    prisma.customProject.findMany({
      where: { isVisible: true },
      orderBy: { order: 'asc' }
    }),
    prisma.githubRepoConfig.findMany(),
    prisma.skill.findMany({ orderBy: { order: "asc" } }),
    prisma.experience.findMany({ orderBy: { startDate: "desc" } }),
    prisma.education.findMany({ orderBy: { startDate: "desc" } }),
    prisma.testimonial.findMany({
      where: { isVisible: true },
      orderBy: { order: 'asc' }
    }),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
      take: 6
    }),
    prisma.caseStudy.findMany({
      where: { isVisible: true, featured: true },
      orderBy: { order: 'asc' }
    }).catch(() => []),
    // Fetch stats with fallback defaults
    prisma.siteStats.findFirst().catch(() => ({
      yearsExperience: 2,
      projectsCompleted: 5,
      technologiesMastered: 20,
      githubContributions: 0,
    })),
  ]);

  // Create a map for quick config lookup
  const configMap = new Map(repoConfigs.map(c => [c.repoId, c]));

  // Filter and config repos
  const visibleRepos = repos.filter((repo: Repository) => {
    const config = configMap.get(repo.id);
    return config?.isVisible ?? true;
  });

  // Sort: Featured first, then by stars
  const sortedRepos = visibleRepos.sort((a: Repository, b: Repository) => {
    const configA = configMap.get(a.id);
    const configB = configMap.get(b.id);

    if (configA?.isFeatured && !configB?.isFeatured) return -1;
    if (!configA?.isFeatured && configB?.isFeatured) return 1;

    return b.stargazers_count - a.stargazers_count;
  }).slice(0, 6);

  return (
    <div className="space-y-0">
      {/* Hero with Stats Counter & Availability Badge */}
      <Hero
        skills={skills}
        stats={stats || {
          yearsExperience: 3,
          projectsCompleted: 50,
          technologiesMastered: 20,
          githubContributions: 1000,
        }}
      />
      {/* GitHub Stats */}
      <section className="py-16">
        <div className="container-width">
          <h2 className="text-3xl font-bold text-center mb-8">
            GitHub <span className="text-gradient-blue">Activity</span>
          </h2>
          <GitHubStats username={username} />
        </div>
      </section>
      {/* Skills with Tech Stack Visualization */}
      <Skills skills={skills} />
      {/* <TechStackViz skills={skills} />  */}

      {/* Experience & Education (Combined Timeline) */}
      <Timeline experience={experience} education={education} />

      {/* Also keep individual sections for detailed view */}
      {/* <Experience experience={experience} />
      <Education education={education} /> */}

      {/* Projects */}
      <ProjectGrid githubRepos={sortedRepos} customProjects={customProjects} />

      {/* Case Studies - Featured Projects in Detail */}
      <CaseStudies caseStudies={caseStudies} />

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} />

      {/* Blog */}
      <Blog posts={blogPosts} />

      {/* Newsletter */}
      {/* <Newsletter /> */}

      {/* Contact */}
      <Contact />
    </div>
  );
}
