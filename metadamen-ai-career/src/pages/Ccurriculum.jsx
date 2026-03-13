import React from "react";
import { CurriculumPageWrapper } from "@/components/learning/CurriculumTemplate";
import { C_CURRICULUM, ALL_C_MOCK_TESTS } from "@/components/learning/cData";

export default function Ccurriculum() {
  return (
    <CurriculumPageWrapper
      title="Basics of C Programming"
      subtitle="Master C fundamentals — pointers, arrays, strings, structures, memory management and file I/O with cheat notes and practice tests."
      emoji="🔵"
      heroImage="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80"
      curriculum={C_CURRICULUM}
      mockTests={ALL_C_MOCK_TESTS}
      storageKey="c_progress"
      stats={[
        { label: "Topics", value: "2" },
        { label: "Practice Qs", value: "70+" },
        { label: "Mock Tests", value: "3" },
      ]}
    />
  );
}