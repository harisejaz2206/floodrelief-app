export interface DonationRecord {
  id: string;
  cnic: string;
  name?: string;
  phone?: string;
  donationType: string[];
  createdAt: string;
}

export interface DonationFormData {
  cnic: string;
  name: string;
  phone: string;
  donationType: string[];
}

export type DonationType = 'Cash' | 'Food' | 'Clothes' | 'Medicine' | 'Other';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}
