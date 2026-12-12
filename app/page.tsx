import HeroText from "@/components/home/herotext";


export default function Home() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw' }}>

      <div style={{ position: 'fixed', alignItems: 'center', height: '100vh' }}>

        <HeroText />

      </div>

    </div>

  );
}
