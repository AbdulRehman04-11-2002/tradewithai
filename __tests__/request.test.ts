import { Request } from '@/services/interface/request/request.interface';
import { getFieldValue, mapRequestToTransaction } from '@/utils/requestHelpers';

// Mock data
const mockRequest: Request = {
  id: '1',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  creatorId: 'user1',
  formTemplateId: 'template1',
  creator: {
    id: 'user1',
    email: 'user@example.com',
    username: 'testuser',
  },
  formTemplate: {
    id: 'template1',
    name: 'Test Template',
    description: 'Test Description',
    isActive: true,
    version: 1,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    fields: [
      {
        id: 'field1',
        key: 'applicant_name',
        label: 'Applicant Name',
        fieldType: 'TEXT',
        order: 1,
        width: 'full',
        answer: 'John Doe',
        defaultValue: '',
      },
      {
        id: 'field2',
        key: 'lc_amount',
        label: 'LC Amount',
        fieldType: 'TEXT',
        order: 2,
        width: 'full',
        answer: '$100,000',
        defaultValue: '',
      },
    ],
  },
};

describe('Request Module', () => {
  describe('getFieldValue', () => {
    it('returns field value by key', () => {
      const result = getFieldValue(mockRequest, ['applicant_name']);
      expect(result).toBe('John Doe');
    });

    it('returns field value by label', () => {
      const result = getFieldValue(mockRequest, ['LC Amount']);
      expect(result).toBe('$100,000');
    });

    it('returns "-" if field not found', () => {
      const result = getFieldValue(mockRequest, ['non_existent']);
      expect(result).toBe('-');
    });

    it('returns "-" if fields are missing', () => {
      const requestWithoutFields = {
        ...mockRequest,
        formTemplate: {
          ...mockRequest.formTemplate,
          fields: undefined as any,
        },
      };
      const result = getFieldValue(requestWithoutFields, ['applicant_name']);
      expect(result).toBe('-');
    });
  });

  describe('mapRequestToTransaction', () => {
    it('maps request to transaction format', () => {
      const result = mapRequestToTransaction(mockRequest);
      expect(result.refNo).toBe('1');
      expect(result.requestDate).toBe('1/1/2024');
      expect(result.lcApplicant).toBe('John Doe');
      expect(result.lcAmount).toBe('$100,000');
    });

    it('returns "-" for missing fields', () => {
      const requestWithMinimalFields = {
        ...mockRequest,
        formTemplate: {
          ...mockRequest.formTemplate,
          fields: [],
        },
      };
      const result = mapRequestToTransaction(requestWithMinimalFields);
      expect(result.requestExpiry).toBe('-');
      expect(result.productType).toBe('-');
    });
  });
});
