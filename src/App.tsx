import React from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { StoryScrollProvider } from "./context/StoryScrollContext";
import { SmoothScroll } from "./components/SmoothScroll";
import { Atmosphere } from "./components/Atmosphere";
import { OrbitalBackdrop } from "./components/orbital/OrbitalBackdrop";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { StoryProgress } from "./components/StoryProgress";
import {
  Hero,
  AboutBento,
  Projects,
  Skills,
  ExperienceTimeline,
  ContactSection,
} from "./components/sections";
import { Footer } from "./components/Footer";

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <SmoothScroll>
        <StoryScrollProvider>
          {/* Skip to Main Content Link for Keyboard Accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-signal focus:text-void focus:font-mono focus:text-xs focus:font-bold focus:rounded-full focus:shadow-lg"
          >
            Skip to content / ข้ามไปยังเนื้อหา
          </a>

          {/* Whole-page progress below 2xl, where the chapter pill only
              tracks the current chapter; at 2xl the story rail takes over. */}
          <ScrollProgressBar className="h-px bg-signal/70 2xl:hidden" />

          <div className="min-h-[100dvh] relative bg-void text-ink selection:bg-primary selection:text-void flex flex-col font-sans overflow-x-clip">
            {/* Chapter lighting that shifts as the story scrolls */}
            <Atmosphere />

            {/* Ultra-subtle Technical Grid Background Layer */}
            <div className="fixed inset-0 pointer-events-none technical-grid-bg opacity-12 z-0" />

            {/* Stars and a hairline Earth; loads after first paint */}
            <OrbitalBackdrop />

            <StoryProgress />

            {/* Main Content Sections with Generous Editorial Whitespace */}
            <main
              id="main-content"
              tabIndex={-1}
              className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-20 sm:pb-32 outline-none"
            >
              <Hero />
              <AboutBento />
              <Projects />
              <Skills />
              <ExperienceTimeline />
              <ContactSection />
            </main>

            {/* Minimalist Editorial Footer */}
            <Footer />
          </div>
        </StoryScrollProvider>
      </SmoothScroll>
    </LanguageProvider>
  );
};

export default App;
