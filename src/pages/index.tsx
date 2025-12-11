import Head from 'next/head';
import { useState, useEffect } from 'react';
import { MidnightBackground } from '@/components/MidnightBackground';
import { BulletFollower } from '@/components/BulletFollower';
import { GunStartup } from '@/components/GunStartup';
import { Hero } from '@/components/Hero';
import { FeatureShowcase } from '@/components/FeatureShowcase';
import { KineticDiagram } from '@/components/KineticDiagram';
import { UseCases } from '@/components/UseCases';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [showStartup, setShowStartup] = useState(true);

  useEffect(() => {
    // Show startup animation for 10 seconds, then hide it
    const timer = setTimeout(() => {
      setShowStartup(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Head>
        <title>SENTRY - Precision. Awareness. Control.</title>
        <meta name="description" content="Advanced tactical awareness system. Real-time situational intelligence. Engineered for autonomous environments." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <MidnightBackground />
      {showStartup && <GunStartup />}
      <BulletFollower />

      <main className="relative z-10">
        <div id="hero" className="relative">
          <Hero />
        </div>

        <div id="about" className="relative">
          <FeatureShowcase />
        </div>

        <div id="diagram" className="relative">
          <KineticDiagram />
        </div>

        <div id="usecases" className="relative">
          <UseCases />
        </div>

        <div id="contact" className="relative">
          <Footer />
        </div>
      </main>
    </>
  );
}
