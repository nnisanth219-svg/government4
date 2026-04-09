import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchHeader from './components/SearchHeader';
import ZigzagViolations from './components/ZigzagViolations';
import TimelineBand from './components/TimelineBand';
import CtaBand from './components/CtaBand';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cc-bg">
      <Header />

      <main>
        {/* 1. Search-first hero */}
        <SearchHeader />

        {/* 2–4. Zigzag violation blocks + timeline band interleaved */}
        {/* Minor & Moderate violations render first, then timeline, then serious */}
        <ZigzagViolations />

        {/* 5. Resolution timeline stats band */}
        <TimelineBand />

        {/* 6. Final CTA band */}
        <CtaBand />
      </main>

      <Footer />
    </div>
  );
}