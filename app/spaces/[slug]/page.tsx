import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpaceDetailView } from "@/components/SpaceDetailView";
import { site, studioSpaces } from "@/data/content";

interface SpacePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return studioSpaces.map((space) => ({ slug: space.slug }));
}

export async function generateMetadata({ params }: SpacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const space = studioSpaces.find((item) => item.slug === slug);
  if (!space) return { title: site.fullName };

  return {
    title: `${space.title} | ${site.name}`,
    description: space.description,
    openGraph: {
      title: `${space.title} | ${site.fullName}`,
      description: space.description,
      images: [{ url: space.coverImage }],
    },
  };
}

export default async function SpacePage({ params }: SpacePageProps) {
  const { slug } = await params;
  const space = studioSpaces.find((item) => item.slug === slug);
  if (!space) notFound();

  return <SpaceDetailView space={space} />;
}
