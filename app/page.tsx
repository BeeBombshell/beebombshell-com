import type { Metadata } from "next";
import { getProfile, getProjects, getPosts, getTakes } from "@/lib/queries";
import { HeroSection } from "@/components/hero/hero-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [profile, projects, posts, takes] = await Promise.all([
    getProfile(),
    getProjects(),
    getPosts(),
    getTakes(),
  ]);

  return (
    <HeroSection
      profile={profile}
      selectedProjects={projects}
      recentPosts={posts}
      takes={takes}
    />
  );
}
