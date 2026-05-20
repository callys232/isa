export interface CropPriceRecord {
  current: number;
  unit: string;
  trend: number[];
  peak: string;
  low: string;
  advice: string;
}

export const mockCropPrices: Record<string, CropPriceRecord> = {
  Tomatoes: {
    current: 18000, unit: '25kg basket',
    trend: [14000, 15500, 18000, 22000, 16000, 13000, 18000],
    peak: 'Nov–Jan (Dry Season)', low: 'Jun–Aug (Peak Harvest)',
    advice: 'Hold until November if you have cold storage access. Dry season prices are 40–60% higher.',
  },
  Maize: {
    current: 42000, unit: 'tonne',
    trend: [35000, 38000, 42000, 45000, 40000, 38000, 42000],
    peak: 'Dec–Feb (Pre-planting)', low: 'Oct–Nov (Post-harvest)',
    advice: 'Store for 3–4 months post-harvest. Pre-planting season prices are consistently 25% higher.',
  },
  Pepper: {
    current: 55000, unit: '50kg bag',
    trend: [45000, 50000, 55000, 65000, 48000, 44000, 55000],
    peak: 'Dec–Feb', low: 'Aug–Sep',
    advice: 'Dry and store pepper to sell in December–February when prices peak.',
  },
  Rice: {
    current: 55000, unit: '50kg bag',
    trend: [48000, 52000, 55000, 60000, 54000, 50000, 55000],
    peak: 'May–Jul', low: 'Nov–Jan',
    advice: 'Rice prices are relatively stable. Sell to millers for better margins than open market.',
  },
  Cassava: {
    current: 90000, unit: 'tonne',
    trend: [75000, 82000, 90000, 95000, 88000, 82000, 90000],
    peak: 'Mar–Jun', low: 'Oct–Dec',
    advice: 'Consider processing to garri or starch for 3× value addition.',
  },
  Soybeans: {
    current: 380000, unit: 'tonne',
    trend: [310000, 340000, 380000, 400000, 360000, 340000, 380000],
    peak: 'Feb–Apr', low: 'Nov–Dec',
    advice: 'Export grade soybeans command premium. Consider NASC certification for export markets.',
  },
};
