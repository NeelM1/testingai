import Head from 'next/head';
import { MidnightBackground } from '@/components/MidnightBackground';
import { BulletFollower } from '@/components/BulletFollower';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FeatureShowcase } from '@/components/FeatureShowcase';
import { KineticDiagram } from '@/components/KineticDiagram';
import { UseCases } from '@/components/UseCases';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>SENTRY - Precision. Awareness. Control.</title>
        <meta name="description" content="Advanced tactical awareness system. Real-time situational intelligence. Engineered for autonomous environments." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <MidnightBackground />
      <BulletFollower />
      <Header />

      <main className="relative z-10">
        <div id="hero" className="relative">
          <Hero />
        </div>

        <div id="systems" className="relative">
          <FeatureShowcase />
        </div>

        <div id="technology" className="relative">
          <KineticDiagram />
        </div>

        <div id="deployment" className="relative">
          <UseCases />
        </div>

        <div id="contact" className="relative">
          <Footer />
        </div>
      </main>
    </>
  );
}
