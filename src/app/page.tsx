"use client";

import { Navbar } from "@/components/questo/navbar";
import { Hero } from "@/components/questo/hero";
import { StatsBar } from "@/components/questo/stats-bar";
import { CitiesSection } from "@/components/questo/cities-section";
import { CategoriesSection } from "@/components/questo/categories-section";
import { FeaturedQuests } from "@/components/questo/featured-quests";
import { LibrarySection } from "@/components/questo/library-section";
import { HowItWorks } from "@/components/questo/how-it-works";
import { Features } from "@/components/questo/features";
import { Testimonials } from "@/components/questo/testimonials";
import { Leaderboard } from "@/components/questo/leaderboard";
import { Faq } from "@/components/questo/faq";
import { AppCta } from "@/components/questo/app-cta";
import { Footer } from "@/components/questo/footer";
import { QuestDetailDialog } from "@/components/questo/quest-detail-dialog";
import { BookingDialog } from "@/components/questo/booking-dialog";
import { ReviewsDialog } from "@/components/questo/reviews-dialog";
import { CartSheet } from "@/components/questo/cart-sheet";
import { CheckoutDialog } from "@/components/questo/checkout-dialog";
import { PlayQuest } from "@/components/questo/play-quest";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <StatsBar />
        <CitiesSection />
        <CategoriesSection />
        <FeaturedQuests />
        <LibrarySection />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Leaderboard />
        <Faq />
        <AppCta />
      </main>

      <Footer />

      {/* Global dialogs & overlays */}
      <QuestDetailDialog />
      <BookingDialog />
      <ReviewsDialog />
      <CartSheet />
      <CheckoutDialog />
      <PlayQuest />
    </div>
  );
}
