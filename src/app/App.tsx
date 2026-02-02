import React from 'react';
import { Hero } from '@/app/components/Hero';
import { Links } from '@/app/components/Links';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans selection:bg-white selection:text-black">
      <main>
        <Hero />
        <Links />
      </main>
      <Footer />
    </div>
  );
}
