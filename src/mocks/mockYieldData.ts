export interface CropYieldRecord {
  baseYield: number;
  pricePerTonne: number;
}

export const mockYieldData: Record<string, CropYieldRecord> = {
  Maize:     { baseYield: 4.5,  pricePerTonne: 280000 },
  Tomatoes:  { baseYield: 18,   pricePerTonne: 180000 },
  Rice:      { baseYield: 3.5,  pricePerTonne: 550000 },
  Cassava:   { baseYield: 22,   pricePerTonne: 90000  },
  Pepper:    { baseYield: 8,    pricePerTonne: 600000 },
  Cowpea:    { baseYield: 1.8,  pricePerTonne: 450000 },
  Soybeans:  { baseYield: 2.0,  pricePerTonne: 380000 },
  Groundnuts:{ baseYield: 2.5,  pricePerTonne: 420000 },
};
