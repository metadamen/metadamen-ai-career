import React from "react";
import { CurriculumPageWrapper } from "@/components/learning/CurriculumTemplate";
import { OS_CURRICULUM, ALL_OS_MOCK_TESTS } from "@/components/learning/osData";

export default function OScurriculum() {
  return (
    <CurriculumPageWrapper
      title="Operating Systems"
      subtitle="Master Process Management, Memory Management, Deadlocks, Synchronization & File Systems — essential for FAANG and product company interviews."
      emoji="⚙️"
      heroImage="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80"
      curriculum={OS_CURRICULUM}
      mockTests={ALL_OS_MOCK_TESTS}
      storageKey="os_progress"
      stats={[
        { label: "Topics", value: "4" },
        { label: "Practice Qs", value: "120+" },
        { label: "Mock Tests", value: "3" },
      ]}
    />
  );
}