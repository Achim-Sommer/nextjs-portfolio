'use client';

import { PortfolioLocaleProvider, type PortfolioLocale } from './locale';
import './demo.css';
import './motion.css';
import { Projects, Tools } from './Showcase';
import { MotionConfig } from 'framer-motion';
import SiteHeader from '@/components/demo/SiteHeader';
import Hero from '@/components/demo/Hero';
import AboutMe from './AboutMe';
import CareerTimeline from '@/components/demo/Career';
import Studies from '@/components/demo/Studies';
import LatestPosts from './LatestPosts';
import Contact from '@/components/demo/Contact';
import Hosting from './Hosting';
import { Wiring } from './Wiring';
import Footer from './Footer';
import type { LatestBlogPost } from '../../../lib/blog';

interface MainContentProps {
  latestPosts?: LatestBlogPost[];
  locale?: PortfolioLocale;
}

export default function MainContent({ latestPosts, locale = 'de' }: MainContentProps) {
  return (
    // Wer im System reduzierte Bewegung eingestellt hat, bekommt keine Einblend-Animationen
    <PortfolioLocaleProvider locale={locale}>
      <MotionConfig reducedMotion="user">
        <div className="portfolio-preview">
          <SiteHeader />
          <main id="main-content" className="demo3 min-h-screen bg-canvas">
            <Hero />
            <AboutMe />
            <Projects />
            <CareerTimeline />
            <Studies />
            {latestPosts && latestPosts.length > 0 && <LatestPosts posts={latestPosts} />}
            <Tools />
            <Hosting />
            <Contact />
          </main>
          <Footer />
          <Wiring />
        </div>
      </MotionConfig>
    </PortfolioLocaleProvider>
  );
}
