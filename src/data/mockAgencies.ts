import { Agency } from '../types';

export const mockAgencies: Agency[] = [
  {
    id: '1',
    name: 'FCT Water Board',
    description: 'Responsible for water supply and distribution in the Federal Capital Territory.',
    contact: '0800-WATER-FCT',
    requirements: [
      'Evidence of property ownership',
      "Valid identification (NIN/Driver's License)",
      'Proof of payment for connection fee'
    ],
    website: 'https://fctwater.gov.ng'
  },
  {
    id: '2',
    name: 'Abuja Environmental Protection Board (AEPB)',
    description: 'Manages waste collection, sewage disposal, and environmental sanitation.',
    contact: '09-234-AEPB',
    requirements: [
      'Proof of residence in Gwarinpa',
      'Waste management bill receipt'
    ]
  },
  {
    id: '3',
    name: 'Abuja Municipal Area Council (AMAC)',
    description: 'Local government authority for municipal services and local infrastructure.',
    contact: '080-AMAC-CARE',
    requirements: [
      'Business permit (for commercial properties)',
      'Land allocation document'
    ]
  },
  {
    id: '4',
    name: 'Federal Capital Development Authority (FCDA)',
    description: 'The main agency for infrastructure development and planning in Abuja.',
    contact: 'info@fcda.gov.ng',
    requirements: [
      'Building plan approval',
      'Right of Occupancy (R of O)'
    ]
  }
];
