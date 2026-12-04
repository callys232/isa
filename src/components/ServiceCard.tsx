"use client";

import Link from "next/link";
import {
  FaLightbulb, FaSeedling, FaCalendarAlt, FaFileInvoice,
  FaStore, FaMicrochip, FaRobot, FaCode, FaTractor,
} from "react-icons/fa";
import { ServiceDefinition, ServiceIconKey } from "@/src/config/services";
import { STANDPOINTS, UserStandpoint } from "@/src/config/standpoints";

function renderServiceIcon(iconKey: ServiceIconKey, size: number) {
  switch (iconKey) {
    case "store":     return <FaStore size={size} className="text-green-600" />;
    case "tractor":   return <FaTractor size={size} className="text-amber-600" />;
    case "microchip": return <FaMicrochip size={size} className="text-blue-600" />;
    case "robot":     return <FaRobot size={size} className="text-purple-600" />;
    case "code":      return <FaCode size={size} className="text-gray-700" />;
    case "calendar":  return <FaCalendarAlt size={size} className="text-purple-600" />;
    case "invoice":   return <FaFileInvoice size={size} className="text-indigo-600" />;
    case "lightbulb": return <FaLightbulb size={size} className="text-amber-500" />;
    case "seedling":  return <FaSeedling size={size} className="text-green-600" />;
  }
}

interface ServiceCardProps {
  service: ServiceDefinition;
  activeStandpoint: UserStandpoint;
  variant?: "primary" | "secondary";
}

export default function ServiceCard({
  service,
  activeStandpoint,
  variant = service.category,
}: ServiceCardProps) {
  const override = service.roleOverrides?.[activeStandpoint];
  const href = override?.href ?? service.href;
  const description = override?.description ?? service.description;
  const cta = override?.cta ?? service.defaultCta;
  const isRecommended = service.standpoints.includes(activeStandpoint);

  if (variant === "secondary") {
    return (
      <Link
        href={href}
        className={`bg-white rounded-xl border p-4 hover:shadow-md hover:border-green-300 transition-all group flex flex-col justify-between ${
          isRecommended ? "border-green-300 ring-1 ring-green-100" : "border-gray-200"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="shrink-0">{renderServiceIcon(service.iconKey, 18)}</span>
              <h4 className="font-bold text-gray-800 text-sm group-hover:text-green-700 transition-colors truncate">
                {service.name}
              </h4>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${service.tierBadgeClass}`}>
              {service.tier}
            </span>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed mb-3">{description}</p>
        </div>
        <span className="text-green-600 text-xs font-bold flex items-center gap-1 group-hover:gap-1.5 transition-all">
          {cta} →
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`group bg-gradient-to-br ${service.gradient} rounded-2xl border-2 ${
        isRecommended ? "border-green-500 ring-2 ring-green-200/70" : service.borderColor
      } p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
    >
      <div>
        <div className="flex items-start justify-between mb-3 gap-2">
          <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
            {renderServiceIcon(service.iconKey, 26)}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {isRecommended && (
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-green-600 text-white">
                Recommended for you
              </span>
            )}
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${service.tierBadgeClass}`}>
              {service.tier}
            </span>
          </div>
        </div>
        <h3 className="text-xl font-extrabold text-gray-800 mb-2 group-hover:text-green-700 transition-colors">
          {service.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
      </div>

      <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
        <span className="text-green-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
          {cta} →
        </span>
        <div className="flex gap-1 flex-wrap">
          {service.standpoints.map(spId => (
            <span
              key={spId}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 text-gray-600 border border-gray-200"
            >
              {STANDPOINTS[spId].emoji} {STANDPOINTS[spId].shortLabel}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
