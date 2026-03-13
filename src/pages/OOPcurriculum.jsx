import React from "react";
import { CurriculumPageWrapper } from "@/components/learning/CurriculumTemplate";
import { OOP_CURRICULUM, ALL_C_MOCK_TESTS } from "@/components/learning/cData";

export default function OOPcurriculum() {
  return (
    <CurriculumPageWrapper
      title="OOP Concepts & C++"
      subtitle="Master Object-Oriented Programming — 4 pillars, classes, inheritance, polymorphism, STL, templates, smart pointers and modern C++."
      emoji="🟠"
      heroImage="https://images.unsplash.com/photo-1542903660-eedba2cda473?w=1200&q=80"
      curriculum={OOP_CURRICULUM}
      mockTests={ALL_C_MOCK_TESTS}
      storageKey="oop_progress"
      stats={[
        { label: "Topics", value: "2" },
        { label: "Practice Qs", value: "70+" },
        { label: "Mock Tests", value: "3" },
      ]}
    />
  );
}