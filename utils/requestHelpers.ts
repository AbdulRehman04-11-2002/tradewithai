import { Request } from '@/services/interface/request/request.interface';
import { ITransactionRequest } from '@/interfaces/interface';

/**
 * Helper function to get field value by key or label
 * Searches through form template fields to find a matching field
 */
export const getFieldValue = (request: Request, searchTerms: string[]): string => {
  if (!request.formTemplate?.fields) return '-';
  
  for (const term of searchTerms) {
    const field = request.formTemplate.fields.find((f) => 
      f.key?.toLowerCase().includes(term.toLowerCase()) || 
      f.label?.toLowerCase().includes(term.toLowerCase())
    );
    if (field) {
      return field.answer || field.defaultValue || '-';
    }
  }
  return '-';
};

/**
 * Helper function to map Request to ITransactionRequest
 * Transforms API request data to the format expected by the UI
 */
export const mapRequestToTransaction = (request: Request): ITransactionRequest => {
  return {
    refNo: request.id || '-',
    requestDate: request.createdAt ? new Date(request.createdAt).toLocaleDateString() : '-',
    requestExpiry: getFieldValue(request, ['request_expiry', 'expiry', 'request expiry']),
    productType: getFieldValue(request, ['product_type', 'product type', 'product']),
    lcIssuingBank: getFieldValue(request, ['lc_issuing_bank', 'issuing bank', 'lc issuing bank', 'bank']),
    beneficiary: getFieldValue(request, ['beneficiary']),
    lcApplicant: getFieldValue(request, ['lc_applicant', 'applicant', 'applicant_name', 'applicant name']),
    lcAmount: getFieldValue(request, ['lc_amount', 'amount', 'lc amount']),
  };
};

