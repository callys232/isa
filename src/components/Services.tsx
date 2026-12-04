"use client";

import { useState } from "react";
import AnimatedBackground from "@/src/components/AnimatedBackground";
import ServiceCard from "@/src/components/ServiceCard";
import { SERVICES } from "@/src/config/services";
import { STANDPOINT_LIST, UserStandpoint } from "@/src/config/standpoints";
import { useStandpoint } from "@/src/context/UserContext";

type FilterMode = "all" | UserStandpoint;

export default function Services() {
  const { role, setRole, standpoint } = useStandpoint();
  const [filter, setFilter] = useState<FilterMode>("all");

  const activeStandpoint: UserStandpoint = filter === "all" ? role : filter;

  const visibleServices =
    filter === "all"
      ? SERVICES
      : SERVICES.filter(s => s.standpoints.includes(filter));

  const primaryServices = visibleServices.filter(s => s.category === "primary");
  const secondaryServices = visibleServices.filter(s => s.category === "secondary");

  const handleFilterClick = (next: FilterMode) => {
    setFilter(next);
    if (next !== "all") {
      setRole(next);
    }
  };

  return (
    <section
      id="services-section"
      aria-label="ISA Services"
      className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-white via-gray-50 to-green-50"
    >
      <AnimatedBackground variant="green" density="light" opacity={0.07} />

      <div className="relative z-10">
        <div className="max-w-6xl mx-auto text-center mb-8">
          <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full mb-3 ${standpoint.badgeClass}`}>
            {standpoint.emoji} Active Viewpoint: {standpoint.label}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            One Platform. Every Standpoint.
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Filter by your role or explore the full suite — every service adapts its workflow, tools, and pricing clarity to your standpoint.
          </p>
        </div>

        {/* Interactive Standpoint Filter */}
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter services by user standpoint">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => handleFilterClick("all")}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
              filter === "all"
                ? "bg-gray-900 text-white border-gray-900 shadow-md"
                : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700"
            }`}
          >
            All Services ({SERVICES.length})
          </button>
          {STANDPOINT_LIST.map(sp => {
            const count = SERVICES.filter(s => s.standpoints.includes(sp.id)).length;
            const active = filter === sp.id;
            return (
              <button
                key={sp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterClick(sp.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  active
                    ? "bg-green-600 text-white border-green-600 shadow-md"
                    : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700"
                }`}
              >
                {sp.emoji} {sp.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {/* Primary Platform Features */}
        {primaryServices.length > 0 && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {primaryServices.map(service => (
              <ServiceCard
                key={service.id}
                service={service}
                activeStandpoint={activeStandpoint}
                variant="primary"
              />
            ))}
          </div>
        )}

        {/* Secondary Services */}
        {secondaryServices.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-gray-500 text-sm font-semibold uppercase tracking-wide mb-4">
              {filter === "all" ? "More Platform Tools" : `Additional Tools for ${STANDPOINTS_LABEL(filter)}`}
            </p>
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${
              secondaryServices.length >= 4 ? "md:grid-cols-5" : "md:grid-cols-3"
            } gap-4`}>
              {secondaryServices.map(service => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  activeStandpoint={activeStandpoint}
                  variant="secondary"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function STANDPOINTS_LABEL(id: UserStandpoint): string {
  return STANDPOINT_LIST.find(s => s.id === id)?.label ?? id;
}
