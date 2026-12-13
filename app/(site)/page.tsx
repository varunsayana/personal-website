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
      className="mx-auto w-full max-w-[42rem] space-y-8 px-5 pb-16 sm:px-6"
    >
      <ProfileHeader profile={profile} />
      <Experience entries={experience} />
      <FeaturedProjects projects={projects} />
    </main>
  );
}
