export type RentalPeriod = 'daily' | 'weekly' | 'monthly';
export type ImplementCategory =
  | 'tractor' | 'tiller' | 'sprayer' | 'harvester'
  | 'irrigation' | 'storage' | 'processing' | 'drone' | 'planter'
  | 'truck' | 'logistics';

export interface RentalPricing {
  daily: number;
  weekly: number;
  monthly: number;
}

export interface RentalProvider {
  id: string;
  name: string;
  rating: number;
  totalRentals: number;
  verified: boolean;
  location: string;
  state: string;
  memberSince: string;
  phone: string;
  responseTime: string;
}

export interface ImplementSpec {
  label: string;
  value: string;
}

export interface RentalListing {
  id: string;
  title: string;
  category: ImplementCategory;
  description: string;
  emoji: string;
  gradient: string;
  provider: RentalProvider;

  rentalPrice: RentalPricing;
  purchasePrice: number;
  commissionRate: number;

  availableUnits: number;
  minRentalDays: number;
  maxRentalDays: number;
  deliveryAvailable: boolean;
  operatorIncluded: boolean;
  depositRequired: number;

  specs: ImplementSpec[];
  includes: string[];
  tags: string[];

  rating: number;
  reviews: number;
  totalRentals: number;
  postedAt: string;
  location: string;
  state: string;
  status: 'available' | 'rented' | 'maintenance';
  featured: boolean;
}
