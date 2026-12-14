import ProfileHeader from "@/components/home/header";
import Experience from "@/components/home/experience";
import FeaturedProjects from "@/components/home/featured-projects";
import { getExperience, getProfile, getProjects } from "@/lib/portfolio";

export default async function Home() {
  const [profile, experience, projects] = await Promise.all([
    getProfile(),
    getExperience(),
    getProjects(),
  ]);
  return (
    <main
      id="home"
      className="mx-auto flex w-full max-w-[42rem] flex-col gap-8 px-5 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-9 sm:pb-12"
    >
      <ProfileHeader profile={profile} />
      <Experience entries={experience} />
      <FeaturedProjects projects={projects} />
    </main>
  );
}
