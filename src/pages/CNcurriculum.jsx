import React from "react";
import { CurriculumPageWrapper } from "@/components/learning/CurriculumTemplate";
import { CN_CURRICULUM, ALL_CN_MOCK_TESTS } from "@/components/learning/cnData";

export default function CNcurriculum() {
  return (
    <CurriculumPageWrapper
      title="Computer Networks"
      subtitle="Master OSI Model, Routing Protocols, VLANs, TCP/UDP & Network Security — as asked by Cisco, Juniper, Brocade and top network companies."
      emoji="🌐"
      heroImage="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80"
      curriculum={CN_CURRICULUM}
      mockTests={ALL_CN_MOCK_TESTS}
      storageKey="cn_progress"
      stats={[
        { label: "Topics", value: "6" },
        { label: "Practice Qs", value: "150+" },
        { label: "Mock Tests", value: "3" },
      ]}
    />
  );
}