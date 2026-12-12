import ProfileHeader from "@/components/home/header";
import Experience from "@/components/home/experience";


export default function Home() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw' }}>

      <div style={{ position: 'fixed', alignItems: 'center', height: '100vh' }}>

        <ProfileHeader />
        <Experience />

      </div>

    </div>

  );
}
