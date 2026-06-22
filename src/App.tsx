/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Equipment from "./components/Equipment";
import Membership from "./components/Membership";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Transformation from "./components/Transformation";
import Testimonials from "./components/Testimonials";
import CtaBanner from "./components/CtaBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  const handleSelectPlan = (planDuration: string) => {
    setSelectedPlan(planDuration);
  };

  return (
    <div className="bg-dark-bg min-h-screen text-white overflow-hidden selection:bg-gold selection:text-black">
      {/* Header Sticky Navigation Panel */}
      <Navbar />

      {/* Main Sections flow */}
      <main>
        {/* Immersive Cinematic Hero landing */}
        <Hero />

        {/* Dynamic features block */}
        <About />

        {/* Biomechanical highlight structures */}
        <Equipment />

        {/* Subscriptions tiers listing page */}
        <Membership onSelectPlan={handleSelectPlan} />

        {/* Why Members Love us (Six attributes grid) */}
        <WhyChooseUs />

        {/* Interactive masonry gallery */}
        <Gallery />

        {/* Before and After transformation comparison sliders */}
        <Transformation />

        {/* Testimonials Auto-scroll and google stats badges */}
        <Testimonials />

        {/* Large motivational CTA banner row */}
        <CtaBanner />

        {/* Contact coordinates sheet and digital Whatsapp dynamic form */}
        <Contact selectedPlan={selectedPlan} />
      </main>

      {/* Structured multi-col footer coordinates and license */}
      <Footer />

      {/* Always visible Floating interaction systems (Call, WhatsApp, Scroll to Top) */}
      <FloatingButtons />
    </div>
  );
}

