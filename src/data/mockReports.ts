import { Report } from '../types';

export const mockReports: Report[] = [
  {
    id: '1',
    category: 'Roads',
    description: 'Deep pothole causing traffic at 3rd Avenue near the market.',
    lat: 9.1023,
    lng: 7.4123,
    status: 'In Progress',
    upvotes: 24,
    createdAt: '2024-03-20T10:00:00Z',
    locationName: '3rd Avenue, Gwarinpa'
  },
  {
    id: '2',
    category: 'Waste',
    description: 'Uncollected refuse heap at 5th Avenue junction.',
    lat: 9.1150,
    lng: 7.4200,
    status: 'Submitted',
    upvotes: 12,
    createdAt: '2024-03-21T08:30:00Z',
    locationName: '5th Avenue Junction'
  },
  {
    id: '3',
    category: 'Water',
    description: 'Burst pipe flooding the street since yesterday morning.',
    lat: 9.1080,
    lng: 7.4050,
    status: 'Resolved',
    upvotes: 45,
    createdAt: '2024-03-18T14:20:00Z',
    locationName: 'Gwarinpa II'
  }
];
