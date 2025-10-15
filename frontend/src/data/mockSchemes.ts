export interface Scheme {
  id: string;
  title: string;
  description: string;
  category: 'Income Generation' | 'Skill Development' | 'Infrastructure Support' | 'Healthcare' | 'Education';
  eligibilityCriteria: string[];
  benefits: string[];
  benefitAmount: number;
  applicationDeadline: string;
  status: 'Active' | 'Upcoming' | 'Closed';
  maxBeneficiaries: number;
  currentBeneficiaries: number;
  requiredDocuments: string[];
}

export const mockSchemes: Scheme[] = [
  {
    id: '1',
    title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    description: 'Direct income support to farmers through financial assistance of ₹6,000 per year.',
    category: 'Income Generation',
    eligibilityCriteria: [
      'Must be a farmer with cultivable land',
      'Landholding should be up to 2 hectares',
      'Must have Aadhaar linked bank account',
      'Annual income should not exceed ₹6 lakhs'
    ],
    benefits: [
      '₹6,000 per year in three equal installments',
      'Direct bank transfer to beneficiary account',
      'No repayment required',
      'Covers all types of farmers'
    ],
    benefitAmount: 6000,
    applicationDeadline: '2025-12-31',
    status: 'Active',
    maxBeneficiaries: 140000000,
    currentBeneficiaries: 110000000,
    requiredDocuments: [
      'Aadhaar Card',
      'Bank Account Details',
      'Land Records',
      'Income Certificate'
    ]
  },
  {
    id: '2',
    title: 'Pradhan Mantri Awas Yojana (PMAY)',
    description: 'Housing for all by 2022, providing affordable housing to urban poor.',
    category: 'Infrastructure Support',
    eligibilityCriteria: [
      'Annual income less than ₹3 lakhs for EWS category',
      'Annual income between ₹3-6 lakhs for LIG category',
      'Must not own a pucca house in any part of India',
      'Must be a citizen of India'
    ],
    benefits: [
      'Subsidy up to ₹2.5 lakhs for EWS category',
      'Subsidy up to ₹2.67 lakhs for LIG category',
      'Interest subsidy on home loans',
      'Quality construction assistance'
    ],
    benefitAmount: 267000,
    applicationDeadline: '2025-06-30',
    status: 'Active',
    maxBeneficiaries: 20000000,
    currentBeneficiaries: 15000000,
    requiredDocuments: [
      'Aadhaar Card',
      'Income Certificate',
      'Bank Account Details',
      'Property Documents'
    ]
  },
  {
    id: '3',
    title: 'Skill India Mission - PMKVY',
    description: 'Short-term skill training programs to enhance employability of youth.',
    category: 'Skill Development',
    eligibilityCriteria: [
      'Age between 15-45 years',
      'Minimum 8th standard education',
      'Must be unemployed or underemployed',
      'Indian citizen'
    ],
    benefits: [
      'Free skill training in various sectors',
      'Certification recognized by industry',
      'Placement assistance',
      'Stipend during training period'
    ],
    benefitAmount: 0,
    applicationDeadline: '2025-09-30',
    status: 'Active',
    maxBeneficiaries: 10000000,
    currentBeneficiaries: 7500000,
    requiredDocuments: [
      'Aadhaar Card',
      'Educational Certificates',
      'Bank Account Details',
      'Recent Photograph'
    ]
  },
  {
    id: '4',
    title: 'Ayushman Bharat - PMJAY',
    description: 'Health insurance scheme providing coverage up to ₹5 lakhs per family.',
    category: 'Healthcare',
    eligibilityCriteria: [
      'Must be identified as poor or vulnerable',
      'Part of SECC 2011 database',
      'No existing health insurance coverage',
      'Indian citizen'
    ],
    benefits: [
      'Coverage up to ₹5 lakhs per family per year',
      'Cashless treatment at empaneled hospitals',
      'Pre and post hospitalization expenses',
      'No cap on family size'
    ],
    benefitAmount: 500000,
    applicationDeadline: '2025-12-31',
    status: 'Active',
    maxBeneficiaries: 50000000,
    currentBeneficiaries: 35000000,
    requiredDocuments: [
      'Aadhaar Card',
      'SECC Certificate',
      'Family Details',
      'Bank Account Details'
    ]
  },
  {
    id: '5',
    title: 'Pradhan Mantri Jan Dhan Yojana',
    description: 'Financial inclusion program providing banking services to unbanked citizens.',
    category: 'Infrastructure Support',
    eligibilityCriteria: [
      'Indian citizen above 10 years of age',
      'No existing bank account',
      'Must provide Aadhaar for verification',
      'Valid mobile number required'
    ],
    benefits: [
      'Zero balance savings account',
      'Rupay debit card',
      'Accidental insurance cover of ₹1 lakh',
      'Life insurance cover of ₹30,000'
    ],
    benefitAmount: 0,
    applicationDeadline: '2025-12-31',
    status: 'Active',
    maxBeneficiaries: 100000000,
    currentBeneficiaries: 450000000,
    requiredDocuments: [
      'Aadhaar Card',
      'PAN Card (optional)',
      'Mobile Number',
      'Recent Photograph'
    ]
  },
  {
    id: '6',
    title: 'Mid-Day Meal Scheme',
    description: 'Nutritious meals to school children to improve attendance and nutrition.',
    category: 'Education',
    eligibilityCriteria: [
      'Students enrolled in government schools',
      'Children from classes 1-8',
      'Regular attendance in school',
      'Belongs to economically weaker section'
    ],
    benefits: [
      'Hot cooked meals during school hours',
      'Nutritious food as per government norms',
      'Improves school attendance',
      'Reduces malnutrition among children'
    ],
    benefitAmount: 0,
    applicationDeadline: '2025-03-31',
    status: 'Active',
    maxBeneficiaries: 120000000,
    currentBeneficiaries: 110000000,
    requiredDocuments: [
      'School Admission Certificate',
      'Aadhaar Card',
      'Income Certificate',
      'Birth Certificate'
    ]
  }
];