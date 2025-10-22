import { ITemplate, ITransactionRequest, IBank, IBankContact } from '@/interfaces/interface';
import { Plus, Sparkles, LayoutTemplate, Banknote, FileText } from 'lucide-react';

 export const workflowSteps = [
    {
      title: 'LC Request Created',
      startDate: '01/06/2025',
      endDate: '01/06/2025',
      role: 'Initiation',
      description: 'Triggers when a new LC request is generated.',
      status: 'completed'
    },
    {
      title: 'Upload Required Docs',
      startDate: '01/06/2025',
      endDate: '02/06/2025',
      role: 'Trader',
      description: 'Trader uploads Invoice, B/L, Packing List.',
      status: 'pending'
    },
    {
      title: 'AI Document Validation',
      startDate: '05/03',
      endDate: '05/10',
      role: 'AI Review',
      description: 'AI checks for field mismatches, missing values, incorrect documents.',
      status: 'pending'
    },
    {
      title: 'Manual Compliance Check',
      startDate: '10/16',
      endDate: '10/18',
      role: 'Compliance',
      description: 'Admin or Compliance Officer manually reviews documents.',
      status: 'pending'
    },
    {
      title: 'AI Module',
      startDate: '01/06/2025',
      endDate: '01/06/2025',
      role: 'Initiation',
      description: 'Triggers when a new LC request is generated.',
      status: 'completed'
    },
  ];


  export const templates: ITemplate[] = [
  {
    id: 'custom-template',
    type: 'custom',
    name: 'Customize template of your choice',
    description: 'Start from scratch',
    icon: Plus,
    bgColor: 'bg-white',
    iconColor: 'text-gray-700'
  },
  {
    id: 'ai-template',
    type: 'ai',
    name: 'Generate your form using AI',
    description: 'You can write your prompt and generate forms directly',
    icon: Sparkles,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    id: 'lc-confirmation',
    type: 'predefined',
    name: 'Letter of Credit (LC) Confirmation',
    description: 'Use this template',
    icon: Banknote,
    bgColor: 'bg-white',
    iconColor: 'text-gray-700',
    previewImage: '/assets/preview.svg',
    fields: [
      { id: 'lc-type', name: 'LC Type' },
      { id: 'bank-name', name: 'Bank Name' },
      { id: 'bank-country', name: 'Bank Country' },
      { id: 'bank-city', name: 'Bank City' },
      { id: 'contact-person', name: 'Contact Person' },
      { id: 'phone', name: 'Phone' },
      { id: 'date-created-at', name: 'Date Created At' },
      { id: 'designation', name: 'Designation' },
      { id: 'time', name: 'Time' },
      { id: 'updated-at', name: 'Updated at' },
      { id: 'swift-code', name: 'Swift Code' },
      { id: 'created-at', name: 'Created at' },
    ]
  },
  {
    id: 'lc-discounting',
    type: 'predefined',
    name: 'Letter of Credit (LC) Discounting',
    description: 'Use this template',
    icon: FileText,
    bgColor: 'bg-white',
    iconColor: 'text-gray-700',
    previewImage: '/assets/preview.svg'
  },
  {
    id: 'lc-confirmation-discounting',
    type: 'predefined',
    name: 'Letter of Credit (LC) Confirmation and Discounting',
    description: 'Use this template',
    icon: LayoutTemplate,
    bgColor: 'bg-white',
    iconColor: 'text-gray-700',
    previewImage: '/assets/preview.svg'
  },
];

export const FieldsData=[{ id: 'lc-type', name: 'LC Type' },
    { id: 'bank-name', name: 'Bank Name' },
    { id: 'bank-country', name: 'Bank Country' },
    { id: 'bank-city', name: 'Bank City' },
    { id: 'contact-person', name: 'Contact Person' },
    { id: 'phone', name: 'Phone' },
    { id: 'date-created-at', name: 'Date Created At' },
    { id: 'designation', name: 'Designation' },
    { id: 'time', name: 'Time' },
    { id: 'updated-at', name: 'Updated at' },
    { id: 'swift-code', name: 'Swift Code' },
    { id: 'created-at', name: 'Created at' },]


 export const products = [
    {
      id: 1,
      category: 'Trade and finance',
      title: 'Trade And Finance',
      image: '/assets/product0.svg',
      bgColor: 'bg-gradient-to-br from-purple-900 to-blue-900',
      textColor: 'text-white'
    },
    {
      id: 2,
      category: 'Healthcare',
      title: 'Healthcare',
      image: '/assets/product1.svg',
      bgColor: 'bg-gradient-to-br from-pink-900 to-yellow-900',
      textColor: 'text-gray-900'
    },
    {
      id: 3,
      category: 'E-commerce',
      title: 'E-commerce',
      image: '/assets/product2.svg',
      bgColor: 'bg-gradient-to-br from-green-900 to-gray-900',
      textColor: 'text-gray-900'
    },
    {
      id: 4,
      category: 'Real Estate',
      title: 'IT solutions',
      image: '/assets/product3.svg',
      bgColor: 'bg-gradient-to-br from-voilet-900 to-blue-900',
      textColor: 'text-gray-900'
    },
    {
      id: 5,
      category: 'Real Estate',
      title: 'Real Estate',
      image: '/assets/product4.svg',
      bgColor: 'bg-gradient-to-br from-purple-900 to-blue-900',
      textColor: 'text-white'
    },
    {
      id: 6,
      category: 'Manufacturing',
      title: 'E-Learning/ Education',
      image: '/assets/product5.svg',
      bgColor: 'bg-orange-500',
      textColor: 'text-white'
    },
    {
      id: 7,
      category: 'Manufacturing',
      title: 'Manufacturing',
      image: '/assets/product2.svg',
      bgColor: 'bg-cyan-200',
      textColor: 'text-gray-900'
    },
    {
      id: 8,
      category: 'Banking & Insurance',
      title: 'Banking & Insurance',
      image: '/assets/product3.svg',
      bgColor: 'bg-cyan-900',
      textColor: 'text-gray-900'
    }
  ];

 export const categories = [
      'All Categories',
      'Trade and finance',
      'Healthcare',
      'E-commerce',
      'Real Estate',
      'Manufacturing',
      'Banking & Insurance'
    ];

  export const faqItems = [
    {
      id: 0,
      question: "What is Tredario?",
      answer: "Yes! Tredario allows you to create custom forms, workflows, and dashboards to match your business process. It empowers businesses to manage content, requests, and data-driven processes with zero coding."
    },
    {
      id: 1,
      question: "Can I customize workflows for my trade documents?",
      answer: "Yes! Tredario allows you to create custom forms, workflows, and dashboards to match your business process. It empowers businesses to manage content, requests, and data-driven processes with zero coding."
    },
    {
      id: 2,
      question: "Is Tredario secure?",
      answer: "Yes! Tredario allows you to create custom forms, workflows, and dashboards to match your business process. It empowers businesses to manage content, requests, and data-driven processes with zero coding."
    },
    {
      id: 3,
      question: "Is support available?",
      answer: "Yes! Tredario allows you to create custom forms, workflows, and dashboards to match your business process. It empowers businesses to manage content, requests, and data-driven processes with zero coding."
    },
    {
      id: 4,
      question: "Do I need coding knowledge to use Tredario?",
      answer: "Yes! Tredario allows you to create custom forms, workflows, and dashboards to match your business process. It empowers businesses to manage content, requests, and data-driven processes with zero coding."
    }
  ];

  
export const transactionRequests: ITransactionRequest[] = [
  {
    refNo: '100930',
    requestDate: '18 June 2025',
    requestExpiry: '28 June 2025',
    productType: 'LC Discounting',
    lcIssuingBank: 'Habib Bank Ltd',
    beneficiary: 'John Wick',
    lcApplicant: 'BYCO',
    lcAmount: 'USD 3,40',
  },
  {
    refNo: '100931',
    requestDate: '17 June 2025',
    requestExpiry: '26 June 2025',
    productType: 'LC Confirmation and Discounting',
    lcIssuingBank: 'Habib Bank Ltd',
    beneficiary: 'John Wick',
    lcApplicant: 'BYCO',
    lcAmount: 'USD 3,4031',
  },
  {
    refNo: '100932',
    requestDate: '16 June 2025',
    requestExpiry: '22 June 2025',
    productType: 'LC Discounting',
    lcIssuingBank: 'Habib Bank Ltd',
    beneficiary: 'John Wick',
    lcApplicant: 'BYCO',
    lcAmount: 'USD 3,4023',
  },
  {
    refNo: '100933',
    requestDate: '15 June 2025',
    requestExpiry: '29 June 2025',
    productType: 'LC Confirmation',
    lcIssuingBank: 'Habib Bank Ltd',
    beneficiary: 'John Wick',
    lcApplicant: 'BYCO',
    lcAmount: 'USD 3,4320',
  },
];

export const banksData: IBank[] = [
  {
    id: '1',
    bankName: 'Askari Bank Limited',
    country: 'Pakistan',
    city: 'Karachi',
    swiftCode: 'ASKARIBANK',
    noOfContacts: 2,
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025',
    contacts: [
      {
        id: '1',
        name: 'Ahmed Ali',
        email: 'ahmed.ali@askaribank.com',
        phone: '+92-21-1234567',
        designation: 'Relationship Manager'
      },
      {
        id: '2',
        name: 'Sara Khan',
        email: 'sara.khan@askaribank.com',
        phone: '+92-21-1234568',
        designation: 'Trade Finance Officer'
      }
    ]
  },
  {
    id: '2',
    bankName: 'Citi Bank N.A.',
    country: 'Pakistan',
    city: 'Lahore',
    swiftCode: 'ASKARIBANK',
    noOfContacts: 1,
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025',
    contacts: [
      {
        id: '3',
        name: 'Muhammad Hassan',
        email: 'm.hassan@citibank.com',
        phone: '+92-42-9876543',
        designation: 'Senior Manager'
      }
    ]
  },
  {
    id: '3',
    bankName: 'UNION BANK SH.A.',
    country: 'Pakistan',
    city: 'Islamabad',
    swiftCode: 'ASKARIBANK',
    noOfContacts: 3,
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025',
    contacts: [
      {
        id: '4',
        name: 'Fatima Sheikh',
        email: 'fatima.sheikh@unionbank.com',
        phone: '+92-51-5555555',
        designation: 'Head of Trade Finance'
      },
      {
        id: '5',
        name: 'Omar Farooq',
        email: 'omar.farooq@unionbank.com',
        phone: '+92-51-5555556',
        designation: 'Trade Operations Manager'
      },
      {
        id: '6',
        name: 'Ayesha Malik',
        email: 'ayesha.malik@unionbank.com',
        phone: '+92-51-5555557',
        designation: 'Compliance Officer'
      }
    ]
  }
];