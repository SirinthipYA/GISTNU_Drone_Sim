import React from "react";

import Footer from "../components/Footer";
import AboutPlatform from "../components/AboutPlatform";
import HeroSection from "../components/HeroSection";
import Features from "../components/Features";
import FAQ from "../components/FAQ";
import WelcomeBanner from "../components/WelcomeBanner";
import TargetAudience from "../components/TargetAudience";



export default function Home() {
  return (
    <div
      className="min-h-screen bg-sky-50 text-slate-900 font-kanit flex flex-col overflow-x-hidden"
      style={{ backgroundColor: "#d0f0fd" }}
    >
      <div className="mt-40">
        <HeroSection />
        <WelcomeBanner/>
        
      </div>

 <main className="flex-grow w-full box-border flex flex-col">

  <section className="w-screen bg-[#d0f0fd] -mb-6">
    <AboutPlatform />
    <TargetAudience />
  </section>


  <section className="w-screen bg-white -mb-6">
    <div className="max-w-4xl mx-auto px-6 py-8">
      <Features />
    </div>
  </section>


  <section className="w-screen bg-white -mb-6">
    <div className="max-w-4xl mx-auto px-6 py-8">
      <FAQ />
    </div>
  </section>
</main>


      <Footer />
    </div>
  );
}
