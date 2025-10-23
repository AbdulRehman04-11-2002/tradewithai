/**
 * Template-related helper functions and constants
 */

import { IField } from '@/interfaces/interface';

export interface TemplateFeature {
  id: string;
  description: string;
}

/**
 * Get template features based on template type
 */
export const getTemplateFeatures = (templateType: string): TemplateFeature[] => {
  const featuresMap: Record<string, TemplateFeature[]> = {
    'lc-confirmation': [
      {
        id: 'predefined-structure',
        description: 'Pre-defined structure for LC details, parties, and timelines'
      },
      {
        id: 'dynamic-fields',
        description: 'Dynamic fields for applicant, beneficiary, and issuing bank info'
      },
      {
        id: 'validation',
        description: 'Built-in validation for SWIFT codes and LC numbers'
      },
      {
        id: 'customizable-dates',
        description: 'Customizable expiry, issue dates, and currency settings'
      },
      {
        id: 'encryption',
        description: 'End-to-end encrypted data handling'
      }
    ],
    'invoice-template': [
      {
        id: 'invoice-structure',
        description: 'Pre-defined invoice structure with line items and totals'
      },
      {
        id: 'tax-calculations',
        description: 'Automatic tax calculations and currency conversions'
      },
      {
        id: 'payment-terms',
        description: 'Configurable payment terms and due dates'
      },
      {
        id: 'company-details',
        description: 'Dynamic company and client information fields'
      }
    ],
    'contract-template': [
      {
        id: 'contract-sections',
        description: 'Standard contract sections and clauses'
      },
      {
        id: 'party-details',
        description: 'Dynamic party information and signatures'
      },
      {
        id: 'terms-conditions',
        description: 'Customizable terms and conditions'
      },
      {
        id: 'legal-compliance',
        description: 'Built-in legal compliance checks'
      }
    ]
  };

  return featuresMap[templateType] || featuresMap['lc-confirmation'];
};

/**
 * Get template description based on template type
 */
export const getTemplateDescription = (templateType: string): string => {
  const descriptions: Record<string, string> = {
    'lc-confirmation': 'A pre-configured template to confirm Letters of Credit between applicant, issuing bank, and beneficiary—designed for speed, accuracy, and compliance.',
    'invoice-template': 'A comprehensive invoice template with automated calculations, tax handling, and professional formatting for business transactions.',
    'contract-template': 'A standardized contract template with legal clauses, party information, and customizable terms for various business agreements.'
  };

  return descriptions[templateType] || descriptions['lc-confirmation'];
};

/**
 * Get template title based on template type
 */
export const getTemplateTitle = (templateType: string): string => {
  const titles: Record<string, string> = {
    'lc-confirmation': 'LC Confirmation Template',
    'invoice-template': 'Invoice Template',
    'contract-template': 'Contract Template'
  };

  return titles[templateType] || 'Template';
};

/**
 * Get template key features title based on template type
 */
export const getTemplateKeyFeaturesTitle = (templateType: string): string => {
  const titles: Record<string, string> = {
    'lc-confirmation': 'LC Confirmation Template ~ Key Features',
    'invoice-template': 'Invoice Template ~ Key Features',
    'contract-template': 'Contract Template ~ Key Features'
  };

  return titles[templateType] || 'Template ~ Key Features';
};

/**
 * Get template preview image based on template type
 */
export const getTemplatePreviewImage = (templateType: string, customImage?: string): string => {
  if (customImage) {
    return customImage;
  }

  const defaultImages: Record<string, string> = {
    'lc-confirmation': '/assets/lc-confirmation-preview.svg',
    'invoice-template': '/assets/invoice-preview.svg',
    'contract-template': '/assets/contract-preview.svg'
  };

  return defaultImages[templateType] || '/assets/template-placeholder.svg';
};

/**
 * Get default fields for a template type
 */
export const getDefaultTemplateFields = (templateType: string): IField[] => {
  const defaultFieldsMap: Record<string, IField[]> = {
    'lc-confirmation': [
      {
        id: 'lc-type',
        name: 'LC Type',
        type: 'multiselect',
        options: ['LC Confirmation', 'LC Discounting', 'LC Confirmation & Discounting']
      },
      {
        id: 'bank-name',
        name: 'Bank Name',
        type: 'text'
      },
      {
        id: 'country',
        name: 'Country',
        type: 'text'
      },
      {
        id: 'city',
        name: 'City',
        type: 'text'
      },
      {
        id: 'address',
        name: 'Address',
        type: 'text'
      },
      {
        id: 'phone',
        name: 'Phone',
        type: 'text'
      },
      {
        id: 'poc',
        name: 'Point of Contact',
        type: 'text'
      },
      {
        id: 'swift-code',
        name: 'SWIFT Code',
        type: 'text'
      },
      {
        id: 'date-created',
        name: 'Date Created',
        type: 'text'
      },
      {
        id: 'designation',
        name: 'Designation',
        type: 'multiselect',
        options: ['Manager', 'Officer', 'Director']
      }
    ],
    'invoice-template': [
      {
        id: 'invoice-number',
        name: 'Invoice Number',
        type: 'text'
      },
      {
        id: 'client-name',
        name: 'Client Name',
        type: 'text'
      },
      {
        id: 'amount',
        name: 'Amount',
        type: 'text'
      },
      {
        id: 'currency',
        name: 'Currency',
        type: 'multiselect',
        options: ['USD', 'EUR', 'GBP', 'JPY']
      },
      {
        id: 'due-date',
        name: 'Due Date',
        type: 'text'
      }
    ],
    'contract-template': [
      {
        id: 'contract-title',
        name: 'Contract Title',
        type: 'text'
      },
      {
        id: 'party-a',
        name: 'Party A',
        type: 'text'
      },
      {
        id: 'party-b',
        name: 'Party B',
        type: 'text'
      },
      {
        id: 'contract-value',
        name: 'Contract Value',
        type: 'text'
      },
      {
        id: 'start-date',
        name: 'Start Date',
        type: 'text'
      },
      {
        id: 'end-date',
        name: 'End Date',
        type: 'text'
      }
    ]
  };

  return defaultFieldsMap[templateType] || defaultFieldsMap['lc-confirmation'];
};
