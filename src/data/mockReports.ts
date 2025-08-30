import type { Report } from '../App';

export const mockReports: Report[] = [
  {
    id: '1',
    title: 'Large scale mangrove cutting',
    description: 'Observed heavy machinery clearing mangrove areas for potential land reclamation. Multiple trees have been cut down in the protected zone.',
    location: 'Sundarbans Delta, Zone A-7',
    coordinates: { lat: 22.2587, lng: 89.9004 },
    photos: ['https://images.pexels.com/photos/2249344/pexels-photo-2249344.jpeg'],
    reporterName: 'Rajesh Kumar',
    timestamp: '2025-01-15 10:30 AM',
    priority: 'critical',
    validated: true,
    aiScore: 95.8,
    riskFactors: ['Illegal clearing activity', 'Protected area violation', 'Heavy machinery detected', 'Biodiversity threat'],
    status: 'pending'
  },
  {
    id: '2',
    title: 'Industrial waste dumping',
    description: 'Chemical waste being dumped near mangrove root system, causing visible discoloration of water.',
    location: 'Coastal Area B-3, Mumbai',
    coordinates: { lat: 22.3587, lng: 89.8004 },
    photos: ['https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg'],
    reporterName: 'Fatima Sheikh',
    timestamp: '2025-01-15 09:15 AM',
    priority: 'high',
    validated: true,
    aiScore: 87.2,
    riskFactors: ['Chemical contamination', 'Water pollution detected', 'Ecosystem threat'],
    status: 'investigating'
  },
  {
    id: '3',
    title: 'Plastic waste accumulation',
    description: 'Large amounts of plastic debris washing up in mangrove areas, affecting local wildlife.',
    location: 'Mangrove Creek, Goa',
    coordinates: { lat: 22.1587, lng: 89.7004 },
    photos: ['https://images.pexels.com/photos/2827424/pexels-photo-2827424.jpeg'],
    reporterName: 'Ahmed Hassan',
    timestamp: '2025-01-15 08:45 AM',
    priority: 'medium',
    validated: true,
    aiScore: 76.3,
    riskFactors: ['Marine debris', 'Wildlife entanglement risk', 'Aesthetic pollution'],
    status: 'approved'
  },
  {
    id: '4',
    title: 'Healthy mangrove growth observed',
    description: 'New mangrove saplings showing strong growth after recent restoration efforts in this area.',
    location: 'Restoration Zone C-1, Kerala',
    coordinates: { lat: 22.4587, lng: 89.6004 },
    photos: ['https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg'],
    reporterName: 'Dr. Priya Sharma',
    timestamp: '2025-01-15 07:20 AM',
    priority: 'low',
    validated: true,
    aiScore: 12.5,
    riskFactors: [],
    status: 'approved'
  }
];