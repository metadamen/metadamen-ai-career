import React from "react";
import { CurriculumPageWrapper } from "@/components/learning/CurriculumTemplate";
import { SQL_CURRICULUM, ALL_SQL_MOCK_TESTS } from "@/components/learning/sqlData";

export default function SQLcurriculum() {
  return (
    <CurriculumPageWrapper
      title="SQL Queries Mastery"
      subtitle="Master SQL from basics to advanced — DDL/DML, Joins, Subqueries, Window Functions, CTEs and query optimization for placements."
      emoji="📊"
      heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
      curriculum={SQL_CURRICULUM}
      mockTests={ALL_SQL_MOCK_TESTS}
      storageKey="sql_progress"
      stats={[
        { label: "Topics", value: "2" },
        { label: "Practice Qs", value: "80+" },
        { label: "Mock Tests", value: "3" },
      ]}
    />
  );
}