"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FarmProfile } from "@/src/types/dashboard";
import { mockSensors, mockWeather, mockForecast, mockAlerts, mockFarms } from "@/src/mocks/mockDashboard";
import DashboardHeader from "@/src/components/dashboard/DashboardHeader";
import SensorCard from "@/src/components/dashboard/SensorCard";
import WeatherWidget from "@/src/components/dashboard/WeatherWidget";
import AlertFeed from "@/src/components/dashboard/AlertFeed";
import TrendingVideos from "@/src/components/dashboard/TrendingVideos";
import RentalWidget from "@/src/components/dashboard/RentalWidget";
import GuestGate from "@/src/components/ui/GuestGate";

// Isolate useSearchParams into its own component so Suspense can wrap it
function WelcomeBanner() {
  const params = useSearchParams();
  const [show, setShow] = useState(false);
  useEffect(() => { if (params.get("welcome") === "1") setShow(true); }, [params]);

  if (!show) return null;
  return (
    <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-white font-extrabold text-base">🎉 Welcome to ISA! Your farm dashboard is ready.</p>
          <p className="text-green-200 text-sm">
            Explore your sensors, browse the&nbsp;
            <Link href="/marketplace/rentals" className="font-bold underline hover:text-white">Equipment Rental Hub</Link>,
            or ask your&nbsp;
            <Link href="/aiassistant" className="font-bold underline hover:text-white">AI Farm Advisor</Link> anything.
          </p>
        </div>
        <button onClick={() => setShow(false)}
          className="shrink-0 px-4 py-2 bg-white/20 text-white rounded-xl text-sm font-bold hover:bg-white/30 transition-all border border-white/30">
          Dismiss
        </button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [activeFarm, setActiveFarm] = useState<FarmProfile>(mockFarms[0]);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => { setRefreshCount(c => c + 1); setRefreshing(false); }, 1500);
  };

  return (
    <GuestGate
      feature="Farm Intelligence Dashboard"
      tagline="Monitor your farm in real time — soil sensors, weather forecasts, crop health alerts, and equipment status in one place."
      emoji="📡"
      benefits={[
        "Live IoT sensor data: soil moisture, temperature, pH, humidity",
        "7-day weather intelligence with farm-specific alerts",
        "Automated pest and disease risk notifications",
        "Equipment rental status and upcoming tasks",
        "AI-powered yield and harvest predictions",
      ]}
    >
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={null}>
        <WelcomeBanner />
      </Suspense>

      {/* Sticky Header */}
      <DashboardHeader
        farms={mockFarms}
        activeFarm={activeFarm}
        onFarmChange={setActiveFarm}
        onRefresh={handleRefresh}
        refreshing={refreshing}
      />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Page Title */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800">Farm Intelligence Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">Real-time sensor data, weather, and crop health for {activeFarm.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/account"
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700
                         hover:border-green-300 hover:text-green-700 transition-all shadow-sm">
              👤 My Account
            </Link>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Live · Last updated: just now
              {refreshCount > 0 && <span className="text-green-600 font-semibold">· Refreshed {refreshCount}×</span>}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Farm Health Score', value: `${activeFarm.healthScore}%`, icon: '💚', color: activeFarm.healthScore >= 80 ? 'text-green-600' : 'text-amber-600' },
            { label: 'Days to Harvest',   value: activeFarm.daysToHarvest,    icon: '🌾', color: 'text-green-700' },
            { label: 'Active Alerts',     value: mockAlerts.filter(a => !a.resolved).length, icon: '🔔', color: 'text-amber-600' },
            { label: 'Sensors Online',    value: `${mockSensors.length}/6`,   icon: '📡', color: 'text-blue-600' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4
                                             hover:shadow-md hover:border-green-200 hover:-translate-y-0.5 transition-all">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Sensor Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">📡 Live Sensor Readings</h2>
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              {activeFarm.area} · {activeFarm.crop}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockSensors.map(sensor => (
              <SensorCard key={sensor.id + refreshCount} sensor={sensor} />
            ))}
          </div>
        </div>

        {/* Weather + Alerts + Rentals Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">🌦️ Weather Intelligence</h2>
            <WeatherWidget current={mockWeather} forecast={mockForecast} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">🔔 Smart Alerts</h2>
            <AlertFeed alerts={mockAlerts} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">🚜 Equipment</h2>
            <RentalWidget />
          </div>
        </div>

        {/* Trending AgriTech Videos */}
        <TrendingVideos />

        {/* IoT Upgrade CTA */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 text-white flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-xl font-extrabold mb-1">Upgrade to Full IoT Monitoring</h3>
            <p className="text-green-100 text-sm">Get physical soil sensors, drone imagery, and automated irrigation controls for your farm.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/premium"
              className="px-5 py-2.5 bg-white text-green-700 rounded-xl font-bold text-sm hover:bg-green-50 transition-all shadow-md">
              View Hardware Plans
            </Link>
            <Link href="/contact"
              className="px-5 py-2.5 bg-white/20 text-white rounded-xl font-bold text-sm hover:bg-white/30 transition-all border border-white/30">
              Talk to Expert
            </Link>
          </div>
        </div>
      </div>
    </div>
    </GuestGate>
  );
}
