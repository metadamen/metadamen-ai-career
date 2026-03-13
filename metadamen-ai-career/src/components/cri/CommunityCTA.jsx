import React from "react";
import { Users, ExternalLink } from "lucide-react";
import { base44 } from "@/api/base44Client";

const WHATSAPP_LINK = "https://chat.whatsapp.com/metadamen";

export default function CommunityCTA({ source = "unknown" }) {
  const handleJoin = () => {
    base44.analytics.track({ eventName: "community_clicked", properties: { source } });
    window.open(WHATSAPP_LINK, "_blank");
  };

  return (
    <div className="rounded-2xl p-6 text-center space-y-4" style={{ background: "linear-gradient(135deg, #eff6ff, #fff7ed)", border: "1px solid #dbeafe" }}>
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto text-2xl" style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
        👥
      </div>
      <div>
        <h3 className="text-lg font-bold" style={{ color: "#1e3a5f" }}>You Don't Prepare Alone Here</h3>
        <p className="text-sm mt-1" style={{ color: "#64748b" }}>Join 10,000+ students cracking placements together</p>
      </div>
      <button
        onClick={handleJoin}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90"
        style={{ background: "linear-gradient(135deg, #25d366, #128c7e)" }}
      >
        <Users size={16} />
        Join the Metadamen Placement Community
        <ExternalLink size={14} />
      </button>
    </div>
  );
}