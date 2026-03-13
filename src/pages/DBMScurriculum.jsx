import React from "react";
import { CurriculumPageWrapper } from "@/components/learning/CurriculumTemplate";
import { DBMS_CURRICULUM, ALL_DBMS_MOCK_TESTS } from "@/components/learning/dbmsData";

export default function DBMScurriculum() {
  return (
    <CurriculumPageWrapper
      title="Database Management (DBMS)"
      subtitle="Master ER Model, Normalization (1NF–BCNF), Transactions, ACID, Indexing & Query Optimization — asked in every tech company interview."
      emoji="🗄️"
      heroImage="https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&q=80"
      curriculum={DBMS_CURRICULUM}
      mockTests={ALL_DBMS_MOCK_TESTS}
      storageKey="dbms_progress"
      stats={[
        { label: "Topics", value: "4" },
        { label: "Practice Qs", value: "130+" },
        { label: "Mock Tests", value: "3" },
      ]}
    />
  );
}