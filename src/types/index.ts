export type ReportStatus = 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved';

export interface Report {
  id: string;
  category: 'Waste' | 'Roads' | 'Water' | 'Security' | 'Power' | 'Other';
  description: string;
  lat: number;
  lng: number;
  status: ReportStatus;
  upvotes: number;
  createdAt: string;
  imageUrl?: string;
  locationName: string;
}

export interface Agency {
  id: string;
  name: string;
  description: string;
  contact: string;
  requirements: string[];
  website?: string;
}
