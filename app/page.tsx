"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LuxuryCursor } from "@/components/effects/LuxuryCursor";
import { SearchModal } from "@/components/ui/SearchModal";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { WishlistDrawer } from "@/components/ui/WishlistDrawer";
import { QuickViewModal } from "@/components/ui/QuickViewModal";
import { Hero } from "@/components/sections/Hero";
import { BrandTrust } from "@/components/sections/BrandTrust";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { BestSellers } from "@/components/sections/BestSellers";
import { FragranceNotes } from "@/components/sections/FragranceNotes";
import { LuxuryExperience } from "@/components/sections/LuxuryExperience";
import { FragranceFinder } from "@/components/sections/FragranceFinder";
import { Testimonials } from "@/components/sections/Testimonials";
import { VideoStory } from "@/components/sections/VideoStory";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { InstagramGallery } from "@/components/sections/InstagramGallery";
import { JournalPreview } from "@/components/sections/JournalPreview";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <LuxuryCursor />

      <Navbar />
      <main>
        <Hero />
        <BrandTrust />
        <FeaturedCollections />
        <BestSellers />
        <FragranceNotes />
        <LuxuryExperience />
        <FragranceFinder />
        <Testimonials />
        <VideoStory />
        <WhyChoose />
        <InstagramGallery />
        <JournalPreview />
        <Newsletter />
      </main>
      <Footer />

      <SearchModal />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
    </>
  );
}
