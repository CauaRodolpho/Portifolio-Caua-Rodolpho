import { createFileRoute, notFound } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { ProjectDetail } from "@/features/editorial/ProjectDetail";
import { projectBySlug } from "@/features/editorial/content";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/seo/site";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = projectBySlug(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData, params }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Projeto"} — Cauã Rodolpho` },
      { name: "description", content: loaderData?.description ?? loaderData?.tagline },
      { property: "og:title", content: `${loaderData?.title ?? "Projeto"} — Cauã Rodolpho` },
      { property: "og:description", content: loaderData?.description ?? loaderData?.tagline },
      { property: "og:image", content: SOCIAL_IMAGE },
    ],
    links: SITE_URL ? [{ rel: "canonical", href: `${SITE_URL}projetos/${params.slug}` }] : [],
  }),
  component: CasePage,
});
function CasePage() {
  const { slug } = Route.useParams();
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProjectDetail slug={slug} />
      </LanguageProvider>
    </ThemeProvider>
  );
}
