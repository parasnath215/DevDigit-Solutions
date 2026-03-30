"use client";

import { PageShell } from "@/components/layout/PageShell";
import { MetricsCard } from "@/components/sections/MetricsCard";
import { PerformanceScoreCard, PerformanceMetricsCard } from "@/components/sections/PerformanceScoreCard";
import { HeroSection } from "@/components/sections/HeroSection";
import { LiveProjectCard } from "@/components/sections/LiveProjectCard";
import { AnalyticsCard } from "@/components/sections/AnalyticsCard";
import { BrandingCard } from "@/components/sections/BrandingCard";
import { ClientFeedbackCard } from "@/components/sections/ClientFeedbackCard";
import { PerformanceCard } from "@/components/sections/PerformanceCard";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { motion } from "framer-motion";
import { Footer } from "@/components/sections/Footer";
import GridMotion from "@/components/sections/GridMotion";

const items = [
  'Item 1',
  <div key='jsx-item-1'>Custom JSX Content</div>,
  'https://images.unsplash.com/photo-1723403804231-f4e9b515fe9d?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'Item 2',
  <div key='jsx-item-2'>Custom JSX Content</div>,
  'Item 4',
  <div key='jsx-item-3'>Custom JSX Content</div>,
  'https://images.unsplash.com/photo-1723403804231-f4e9b515fe9d?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'Item 5', 'Item 7', 'Item 8', 'Item 10', 'Item 11', 'Item 13', 'Item 14',
];

const f = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

// The key insight: components own their root element and don't accept className.
// We make the wrapper a positioned container, then use a global style to force
// the direct child (the component's root) to fill it completely.
const FILL: React.CSSProperties = {
  position: "relative",
  overflow: "hidden",
};

export default function Home() {
  return (
    <PageShell>

      {/* BENTO GRID LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4 lg:p-8 w-full">

        {/* ══ ROW 1 ══ */}
        <motion.div
          className="bento-cell col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-3 min-h-[300px]"
          style={{ borderRadius: 20 }}
          {...f(0)}
        >
          <HeroSection />
        </motion.div>

        <motion.div
          className="bento-cell col-span-1 md:col-span-2 lg:col-span-1 min-h-[300px]"
          style={{ borderRadius: 20 }}
          {...f(0.08)}
        >
          <ClientFeedbackCard />
        </motion.div>

        <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col gap-4">
          <motion.div
            className="bento-cell flex-1 min-h-[142px]"
            style={{ borderRadius: 20 }}
            {...f(0.14)}
          >
            <AnalyticsCard />
          </motion.div>
          <motion.div
            className="bento-cell flex-1 min-h-[142px]"
            style={{ borderRadius: 20 }}
            {...f(0.18)}
          >
            <MetricsCard />
          </motion.div>
        </div>

        {/* ══ ROW 2 ══ */}
        <motion.div
          className="bento-cell col-span-1 md:col-span-1 lg:col-span-1 min-h-[300px]"
          style={{ borderRadius: 20 }}
          {...f(0.22)}
        >
          <PerformanceMetricsCard />
        </motion.div>

        <motion.div
          className="bento-cell col-span-1 md:col-span-1 lg:col-span-2 xl:col-span-3 min-h-[300px]"
          style={{ borderRadius: 20 }}
          {...f(0.27)}
        >
          <LiveProjectCard/>
        </motion.div>

        <motion.div
          className="bento-cell col-span-1 md:col-span-2 lg:col-span-1 min-h-[300px]"
          style={{ borderRadius: 20 }}
          {...f(0.31)}
        >
          <BrandingCard />
        </motion.div>

        {/* ══ ROW 3 ══ */}
        <motion.div
          className="bento-cell col-span-1 md:col-span-1 lg:col-span-1 min-h-[210px]"
          style={{ borderRadius: 20 }}
          {...f(0.35)}
        >
          <MetricsCard />
        </motion.div>

        <motion.div
          className="bento-cell col-span-1 md:col-span-1 lg:col-span-1 min-h-[210px]"
          style={{ borderRadius: 20 }}
          {...f(0.38)}
        >
          <AnalyticsCard />
        </motion.div>

        <motion.div
          className="bento-cell col-span-1 md:col-span-2 lg:col-span-1 xl:col-span-2 min-h-[210px]"
          style={{ borderRadius: 20 }}
          {...f(0.41)}
        >
          <PerformanceScoreCard />
        </motion.div>

        <motion.div
          className="bento-cell col-span-1 md:col-span-2 lg:col-span-1 min-h-[210px]"
          style={{ borderRadius: 20 }}
          {...f(0.44)}
        >
          <ClientFeedbackCard/>
        </motion.div>

      </div>

      {/* <GridMotion items={items} /> */}
      <WhyChooseUs />
      <ServicesSection />
      <BrandsSection />
      <TestimonialsSection />
      <Footer />
    </PageShell>
  );
}