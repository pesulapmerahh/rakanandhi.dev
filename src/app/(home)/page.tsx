import {
  HeroSection,
  AboutSection,
  AchievementsSection,
  TechStackSection,
  ProjectsSection,
  CreativeWorksSection,
  ExperienceSection,
  ContactSection
} from "@/features/home/components";
import { creativeWorks, experiences, projects } from "@/components/data";
import { serializeJsonLd } from "@/lib/json-ld";
import { absoluteUrl, siteProfile, siteUrl } from "@/lib/site";

export default function HomePage() {
  const awards = experiences.filter((experience) => experience.type === "award");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: siteProfile.title,
      description: siteProfile.description,
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteProfile.name,
      url: siteUrl,
      email: `mailto:${siteProfile.email}`,
      image: absoluteUrl("/opengraph-image"),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kediri",
        addressRegion: "Jawa Timur",
        addressCountry: "ID",
      },
      jobTitle: ["Software Engineer", "UI/UX Designer", "Photographer", "Videographer"],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "UI/UX Design",
        "Photography",
        "Videography",
        "Science",
        "Physics",
        "Biology",
      ],
      sameAs: [siteProfile.instagram, siteProfile.github, siteProfile.linkedin, siteProfile.evictus],
      award: awards.map((award) => `${award.role} - ${award.organization}`),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteProfile.title,
      inLanguage: "id-ID",
      description: siteProfile.description,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${siteUrl}/#projects`,
      name: "Featured projects by Raka Nandhi Rizaldi",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: project.liveUrl || project.githubUrl || siteUrl,
          creator: {
            "@id": `${siteUrl}/#person`,
          },
          keywords: project.techStack,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${siteUrl}/#creative-works`,
      name: "Photography and videography portfolio",
      itemListElement: creativeWorks.map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: work.title,
          description: `${work.category} ${work.format.toLowerCase()} work by ${siteProfile.name}`,
          image: absoluteUrl(work.imageUrl),
          url: work.linkUrl,
          creator: {
            "@id": `${siteUrl}/#person`,
          },
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <ExperienceSection />
      <TechStackSection />
      <ProjectsSection />
      <CreativeWorksSection />
      <ContactSection />
    </>
  );
}
