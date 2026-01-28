export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  transmission: 'Automatic' | 'Manual';
  bodyType: 'SUV' | 'Sedan' | 'Hatchback' | 'Truck' | 'Coupe';
  imageUrl: string;
  gallery: string[];
  description: string;
  features: string[];
  status: 'Available' | 'Reserved' | 'Sold';
  verified: boolean;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  vehicleOfInterest?: string; // Vehicle ID or description
  budget?: string;
  source: 'WhatsApp' | 'WebForm' | 'AIChat';
  status: 'New' | 'Contacted' | 'Converted' | 'Lost';
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  bodyType: string[];
  minYear: number;
  maxYear: number;
}
