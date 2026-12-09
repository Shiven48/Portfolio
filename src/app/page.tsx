import Navbar from "./(Header)/Navbar";
import Herobody from "./(Header)/Herobody";
import { EngineeringFocus } from "@/components/EngineeringFocus";
import { TrajectoryCoverflow } from "@/components/TrajectoryCoverflow";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { StackSection } from "@/components/StackSection";
import { BlogsSection } from "@/components/BlogsSection";
import { ContactSection } from "@/components/ContactSection";
import {
  Priority,
  getEngineeringPillars,
  getProjects,
  getSelectedWritings,
  getSkillSummary,
} from "@/lib/utils";

// Home route composition (page -> component -> utils -> data.json)

export default function Home() {
  const pillars = getEngineeringPillars();
  const personalProjects = getProjects(Priority.Personal);
  const skillSummary = getSkillSummary();
  const writings = getSelectedWritings();

  return (
    <main className="min-h-screen flex flex-col justify-between pb-20 md:pb-0">
      {/* Top Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Herobody />

      {/* Engineering Focus */}
      <EngineeringFocus pillars={pillars} />

      {/* Trajectory Coverflow Carousel */}
      <TrajectoryCoverflow />

      {/* Open Source & Artifacts */}
      <OpenSourceSection projects={personalProjects} />

      {/* Production Stack (Collapsed by Default) */}
      <StackSection skillSummary={skillSummary} />

      {/* Selected Writings */}
      {writings && writings.length > 0 && (
        <BlogsSection writings={writings} />
      )}

      {/* Get in Touch & Minimalist Footer */}
      <ContactSection />
    </main>
  );
}