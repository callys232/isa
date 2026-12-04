import { NextRequest, NextResponse } from "next/server";

const STATE_COORDS: Record<string, { lat: number; lon: number; label: string }> = {
  Lagos:   { lat: 6.5244, lon: 3.3792, label: "Lagos" },
  FCT:     { lat: 9.0765, lon: 7.3986, label: "Abuja FCT" },
  Abuja:   { lat: 9.0765, lon: 7.3986, label: "Abuja FCT" },
  Kano:    { lat: 12.0022, lon: 8.5920, label: "Kano" },
  Oyo:     { lat: 7.3775, lon: 3.9470, label: "Ibadan, Oyo" },
  Enugu:   { lat: 6.4584, lon: 7.5464, label: "Enugu" },
  Kaduna:  { lat: 10.5105, lon: 7.4165, label: "Kaduna" },
  Benue:   { lat: 7.7322, lon: 8.5391, label: "Makurdi, Benue" },
  Rivers:  { lat: 4.8156, lon: 7.0498, label: "Port Harcourt, Rivers" },
  Ogun:    { lat: 7.1475, lon: 3.3619, label: "Abeokuta, Ogun" },
  Plateau: { lat: 9.8965, lon: 8.8583, label: "Jos, Plateau" },
};

export async function GET(req: NextRequest) {
  const state = req.nextUrl.searchParams.get("state") || "Kano";
  const coords = STATE_COORDS[state] ?? STATE_COORDS.Kano;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=temperature_2m_max,precipitation_probability_max&timezone=Africa%2FLagos&forecast_days=4`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error("Weather upstream error");
    const data = await res.json();

    return NextResponse.json({
      source: "open-meteo",
      location: coords.label,
      current: {
        tempC: Math.round(data.current?.temperature_2m ?? 30),
        humidity: Math.round(data.current?.relative_humidity_2m ?? 65),
        windKmh: Math.round(data.current?.wind_speed_10m ?? 12),
        rainMm: data.current?.precipitation ?? 0,
      },
      daily: (data.daily?.time ?? []).map((date: string, idx: number) => ({
        date,
        maxTempC: Math.round(data.daily.temperature_2m_max?.[idx] ?? 31),
        rainChance: Math.round(data.daily.precipitation_probability_max?.[idx] ?? 20),
      })),
    });
  } catch {
    return NextResponse.json({
      source: "fallback",
      location: coords.label,
      current: { tempC: 31, humidity: 62, windKmh: 11, rainMm: 0 },
      daily: [
        { date: "Today", maxTempC: 31, rainChance: 25 },
        { date: "Tomorrow", maxTempC: 32, rainChance: 40 },
        { date: "Day 3", maxTempC: 30, rainChance: 55 },
      ],
    });
  }
}
