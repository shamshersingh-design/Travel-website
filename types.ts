export enum InquiryStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  BOOKED = 'BOOKED',
  ARCHIVED = 'ARCHIVED'
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  budget: string;
  travelDate: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  aiSummary?: string;
  proposedItinerary?: string;
}

export interface DestinationStat {
  name: string;
  value: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  inquiries: number;
}

export enum NavItem {
  DASHBOARD = 'DASHBOARD',
  INQUIRIES = 'INQUIRIES',
  NEW_INQUIRY = 'NEW_INQUIRY',
  PACKAGES = 'PACKAGES'
}

// --- Public Website Types ---

export interface Package {
  id: string;
  title: string;
  image: string;
  price: string;
  duration: string;
  location: string;
  rating: number;
  reviews: number;
  description: string;
  highlights: string[];
}

export interface Review {
  id: string;
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: any; // Lucide icon component
}