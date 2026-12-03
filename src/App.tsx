/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MedicalStaffSection } from './components/MedicalStaffSection';
import { ServicesSection } from './components/ServicesSection';
import { TechnologySection } from './components/TechnologySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div dir="rtl" lang="ar" className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <TechnologySection />
          <MedicalStaffSection />
          <WhyChooseUsSection />
          <GallerySection />
          <LocationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
